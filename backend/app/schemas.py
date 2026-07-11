"""Pydantic response models."""

from __future__ import annotations

from pydantic import BaseModel


class ClassProbability(BaseModel):
    code: str
    name: str
    probability: float  # percent, 0-100


class PredictionResponse(BaseModel):
    prediction: str  # human-readable class name
    code: str  # short code
    confidence: float  # percent, 0-100
    risk: str
    description: str
    recommendation: str
    probabilities: dict[str, float]  # name -> percent
    top5: list[ClassProbability]
    prediction_time_ms: float
    model_version: str
    val_accuracy: float


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    device: str
    model_version: str


class RootResponse(BaseModel):
    name: str
    version: str
    docs: str
