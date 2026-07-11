"""Environment-based settings."""

from __future__ import annotations

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    model_path: str = "models/best_resnet50.pth"
    model_url: str = ""  # optional: download weights on first run (cloud deploys)
    num_classes: int = 7
    device: str = "auto"  # auto | cpu | cuda
    max_upload_mb: int = 10
    allowed_origins: str = "http://localhost:5173,http://localhost:4173"
    model_version: str = "v1.0.0"
    val_accuracy: float = 86.39

    @property
    def origins(self) -> list[str]:
        return [o.strip() for o in self.allowed_origins.split(",") if o.strip()]


settings = Settings()
