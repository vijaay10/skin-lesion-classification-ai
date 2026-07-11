"""Model loading and inference. Loads the model once, CPU/GPU compatible."""

from __future__ import annotations

import io
import os
import time
import urllib.request

import torch
import torch.nn as nn
from PIL import Image
from torchvision import models, transforms

from app.config import settings
from app.descriptions import DISEASE_INFO

# Must match the training transforms exactly.
IMAGENET_MEAN = [0.485, 0.456, 0.406]
IMAGENET_STD = [0.229, 0.224, 0.225]
INPUT_SIZE = 224
DEFAULT_CLASSES = ["akiec", "bcc", "bkl", "df", "mel", "nv", "vasc"]


class SkinLesionModel:
    """Singleton-style inference wrapper."""

    def __init__(self):
        self.device = self._resolve_device(settings.device)
        self.class_names = DEFAULT_CLASSES
        self.transform = transforms.Compose(
            [
                transforms.Resize((INPUT_SIZE, INPUT_SIZE)),
                transforms.ToTensor(),
                transforms.Normalize(IMAGENET_MEAN, IMAGENET_STD),
            ]
        )
        self.model = self._load()

    @staticmethod
    def _resolve_device(device: str) -> torch.device:
        if device == "auto":
            return torch.device("cuda" if torch.cuda.is_available() else "cpu")
        return torch.device(device)

    def _ensure_weights(self) -> None:
        if not os.path.exists(settings.model_path) and settings.model_url:
            os.makedirs(os.path.dirname(settings.model_path) or ".", exist_ok=True)
            urllib.request.urlretrieve(settings.model_url, settings.model_path)

    def _load(self) -> nn.Module:
        self._ensure_weights()
        model = models.resnet50(weights=None)
        model.fc = nn.Linear(model.fc.in_features, settings.num_classes)
        try:
            ckpt = torch.load(settings.model_path, map_location=self.device, weights_only=True)
        except Exception:
            ckpt = torch.load(settings.model_path, map_location=self.device, weights_only=False)
        if isinstance(ckpt, dict) and "model_state" in ckpt:
            model.load_state_dict(ckpt["model_state"])
            self.class_names = ckpt.get("class_names", DEFAULT_CLASSES)
        else:
            model.load_state_dict(ckpt)
        model.to(self.device).eval()
        return model

    @torch.no_grad()
    def predict(self, image_bytes: bytes) -> dict:
        start = time.perf_counter()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        tensor = self.transform(image).unsqueeze(0).to(self.device)
        probs = torch.softmax(self.model(tensor).float(), dim=1)[0].cpu().numpy()
        elapsed_ms = (time.perf_counter() - start) * 1000

        order = probs.argsort()[::-1]
        top_idx = int(order[0])
        code = self.class_names[top_idx]
        info = DISEASE_INFO.get(code, {})

        probabilities = {
            DISEASE_INFO.get(self.class_names[i], {}).get("name", self.class_names[i]): round(
                float(probs[i]) * 100, 2
            )
            for i in range(len(self.class_names))
        }
        top5 = [
            {
                "code": self.class_names[i],
                "name": DISEASE_INFO.get(self.class_names[i], {}).get("name", self.class_names[i]),
                "probability": round(float(probs[i]) * 100, 2),
            }
            for i in order[:5]
        ]

        return {
            "prediction": info.get("name", code),
            "code": code,
            "confidence": round(float(probs[top_idx]) * 100, 2),
            "risk": info.get("risk", "Unknown"),
            "description": info.get("description", ""),
            "recommendation": info.get("recommendation", ""),
            "probabilities": probabilities,
            "top5": top5,
            "prediction_time_ms": round(elapsed_ms, 1),
            "model_version": settings.model_version,
            "val_accuracy": settings.val_accuracy,
        }


_model: SkinLesionModel | None = None


def get_model() -> SkinLesionModel:
    global _model
    if _model is None:
        _model = SkinLesionModel()
    return _model
