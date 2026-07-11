from app.schemas import ClassProbability, PredictionResponse


def test_prediction_response_roundtrip():
    resp = PredictionResponse(
        prediction="Melanoma",
        code="mel",
        confidence=92.3,
        risk="Malignant",
        description="d",
        recommendation="r",
        probabilities={"Melanoma": 92.3},
        top5=[ClassProbability(code="mel", name="Melanoma", probability=92.3)],
        prediction_time_ms=41.0,
        model_version="v1.0.0",
        val_accuracy=86.39,
    )
    assert resp.code == "mel"
    assert resp.model_dump()["confidence"] == 92.3
