"""API + inference tests using a synthetic checkpoint (no real weights needed)."""

import importlib
import io
import os

import pytest

torch = pytest.importorskip("torch")
pytest.importorskip("torchvision")
pytest.importorskip("fastapi")
pytest.importorskip("httpx")
np = pytest.importorskip("numpy")
from PIL import Image


@pytest.fixture(scope="module")
def client(tmp_path_factory):
    import torch.nn as nn
    from torchvision import models

    ckpt = tmp_path_factory.mktemp("m") / "best.pth"
    model = models.resnet50(weights=None)
    model.fc = nn.Linear(model.fc.in_features, 7)
    torch.save(
        {
            "model_state": model.state_dict(),
            "class_names": ["akiec", "bcc", "bkl", "df", "mel", "nv", "vasc"],
        },
        ckpt,
    )
    os.environ["MODEL_PATH"] = str(ckpt)

    from app import config, inference, main

    importlib.reload(config)
    importlib.reload(inference)
    importlib.reload(main)

    from fastapi.testclient import TestClient

    with TestClient(main.app) as c:
        yield c


def _jpeg(w=120, h=120):
    buf = io.BytesIO()
    Image.fromarray((np.random.rand(h, w, 3) * 255).astype("uint8")).save(buf, "JPEG")
    return buf.getvalue()


def test_root(client):
    assert client.get("/").status_code == 200


def test_health(client):
    body = client.get("/health").json()
    assert body["model_loaded"] is True


def test_predict_schema(client):
    r = client.post("/predict", files={"file": ("x.jpg", _jpeg(), "image/jpeg")})
    assert r.status_code == 200
    body = r.json()
    for key in ("prediction", "code", "confidence", "probabilities", "top5", "prediction_time_ms"):
        assert key in body
    assert abs(sum(body["probabilities"].values()) - 100) < 0.5
    assert len(body["top5"]) == 5
    assert body["top5"][0]["code"] == body["code"]


def test_reject_wrong_type(client):
    assert (
        client.post("/predict", files={"file": ("x.txt", b"hi", "text/plain")}).status_code == 415
    )


def test_reject_corrupt(client):
    assert (
        client.post("/predict", files={"file": ("x.jpg", b"garbage", "image/jpeg")}).status_code
        == 400
    )


def test_missing_file(client):
    assert client.post("/predict").status_code == 422
