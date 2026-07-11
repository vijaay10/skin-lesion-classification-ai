"""FastAPI application for the Skin Lesion AI service."""

from __future__ import annotations

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.inference import get_model
from app.schemas import HealthResponse, PredictionResponse, RootResponse

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger("skin-lesion-ai")

_ALLOWED = {"image/jpeg", "image/jpg", "image/png"}


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Loading model from %s ...", settings.model_path)
    get_model()  # warm the singleton at startup
    logger.info("Model loaded.")
    yield


app = FastAPI(
    title="Skin Lesion AI",
    description="ResNet-50 dermatoscopic skin-lesion classifier.",
    version=settings.model_version,
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.origins,
    # Also allow any localhost port so Vite's port fallback (e.g. 5174) still works in dev.
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1):\d+",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", response_model=RootResponse)
def root():
    return RootResponse(name="Skin Lesion AI", version=settings.model_version, docs="/docs")


@app.get("/health", response_model=HealthResponse)
def health():
    model = get_model()
    return HealthResponse(
        status="ok",
        model_loaded=model.model is not None,
        device=str(model.device),
        model_version=settings.model_version,
    )


@app.post("/predict", response_model=PredictionResponse)
async def predict(file: UploadFile = File(...)):
    if file.content_type not in _ALLOWED:
        raise HTTPException(status_code=415, detail=f"Unsupported file type: {file.content_type}")
    data = await file.read()
    if len(data) > settings.max_upload_mb * 1024 * 1024:
        raise HTTPException(status_code=413, detail="File too large.")
    try:
        result = get_model().predict(data)
    except Exception as exc:  # noqa: BLE001
        logger.exception("Prediction failed")
        raise HTTPException(status_code=400, detail=f"Could not process image: {exc}") from exc
    logger.info(
        "prediction=%s confidence=%.2f time=%.1fms",
        result["code"],
        result["confidence"],
        result["prediction_time_ms"],
    )
    return PredictionResponse(**result)
