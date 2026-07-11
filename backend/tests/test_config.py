from app.config import Settings


def test_defaults():
    s = Settings()
    assert s.num_classes == 7
    assert s.device in {"auto", "cpu", "cuda"}


def test_origins_parsing(monkeypatch):
    monkeypatch.setenv("ALLOWED_ORIGINS", "http://a.com, http://b.com")
    s = Settings()
    assert s.origins == ["http://a.com", "http://b.com"]
