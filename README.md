<div align="center">

# 🩺 DermaScan AI — Skin Lesion Analyzer

**Production-grade full-stack app that classifies dermatoscopic skin-lesion images into 7 diagnostic categories using a fine-tuned ResNet-50.**

[![CI](https://github.com/vijaay10/skin-lesion-classification-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/vijaay10/skin-lesion-classification-ai/actions/workflows/ci.yml)
![Python](https://img.shields.io/badge/Python-3.11-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688)
![PyTorch](https://img.shields.io/badge/PyTorch-2.2%2B-ee4c2c)
![React](https://img.shields.io/badge/React-18-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)
![Accuracy](https://img.shields.io/badge/Val%20Accuracy-86.39%25-14b8a6)
![License](https://img.shields.io/badge/License-MIT-green)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](CONTRIBUTING.md)
![Code style: black](https://img.shields.io/badge/code%20style-black-000000)
![Lint: ruff](https://img.shields.io/badge/lint-ruff-261230)

</div>

> ⚠️ **Not a medical device.** Research and educational demo only. It does not provide a diagnosis. Always consult a qualified dermatologist.

---

## 📸 Screenshots

A modern, responsive interface with dark mode, drag-and-drop upload, animated
confidence visualization, and clear AI explanations.

### Prediction result
![Prediction result: confidence ring, probability chart, and explanation](docs/prediction.png)

### Landing
![DermaScan AI landing page](docs/landing.png)

### Model details
![Model details page](docs/model.png)

### API documentation (Swagger UI)
![FastAPI interactive API docs](docs/api-docs.png)

<table>
  <tr>
    <td align="center"><b>Upload page</b><br><img src="docs/analyze.png" width="440"/></td>
    <td align="center"><b>Mobile view</b><br><img src="docs/mobile.png" width="210"/></td>
  </tr>
</table>

## ✨ Features

- **Premium SaaS-style UI** — responsive, dark mode, Framer Motion animations, medical palette.
- **Drag-and-drop upload** with preview, replace, remove, and loading states.
- **Rich results** — animated confidence ring, probability chart (Recharts), top-5, inference time, model version & accuracy.
- **AI explanation** — plain-language description + recommendation + non-diagnostic disclaimer.
- **FastAPI backend** — model loaded once, `torch.no_grad()`, CPU/GPU auto-detect, structured logging, robust validation.
- **Production tooling** — Docker, GitHub Actions CI, ESLint/Prettier/Ruff/Black/isort, tests, code-split bundle.

## 🏗️ Architecture

```mermaid
flowchart LR
  U[User Browser] -->|upload image| FE[React + Vite Frontend]
  FE -->|POST /predict multipart| API[FastAPI Backend]
  API --> V{Validate MIME + size}
  V -->|ok| PRE[Preprocess: Resize 224 + ImageNet norm]
  PRE --> M[ResNet-50 eval + no_grad]
  M --> SM[Softmax + top-k + timing]
  SM -->|JSON: class, confidence, probs| FE
  FE --> UI[Confidence ring, chart, explanation]
  V -->|invalid| ERR[HTTP 415 / 413 / 400]
```

## 🔁 Prediction sequence

```mermaid
sequenceDiagram
  participant U as User
  participant FE as Frontend (React)
  participant API as FastAPI
  participant ML as ResNet-50
  U->>FE: Drop dermatoscopic image
  FE->>FE: Validate type & size, show preview
  FE->>API: POST /predict (multipart/form-data)
  API->>API: Check content-type + size
  API->>ML: preprocess + forward (torch.no_grad)
  ML-->>API: logits
  API->>API: softmax + top-5 + latency
  API-->>FE: PredictionResponse (JSON)
  FE-->>U: Confidence ring + chart + explanation
```

## 🧰 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Recharts, Lucide, Axios |
| Backend | FastAPI, PyTorch, Torchvision, Pillow, Pydantic |
| Tooling | ESLint, Prettier, Ruff, Black, isort, Pytest, GitHub Actions |
| Infra | Docker, docker-compose, Render / Railway / HF Spaces |

## 🗂️ Project Structure

```
skin-lesion-ai/
├── backend/
│   ├── app/{main,inference,schemas,config,descriptions}.py
│   ├── tests/                 # pytest (API, config, schemas, descriptions)
│   ├── pyproject.toml         # ruff / black / isort / pytest config
│   ├── requirements.txt · requirements-dev.txt · Dockerfile
├── frontend/
│   ├── src/{pages,components,components/ui,context,lib,types}
│   ├── vite.config.ts         # code-split chunks
│   ├── package.json · Dockerfile · nginx.conf
├── .github/{workflows,ISSUE_TEMPLATE,PULL_REQUEST_TEMPLATE.md}
├── docker-compose.yml · render.yaml
└── README · LICENSE · CONTRIBUTING · CODE_OF_CONDUCT · SECURITY · CHANGELOG
```

## 🚀 Quick Start

### Docker (recommended)
```bash
# place weights at backend/models/best_resnet50.pth (or set MODEL_URL)
docker compose up --build
# frontend → http://localhost:5173   backend → http://localhost:8000/docs
```

### Local
```bash
# backend
cd backend && python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# frontend (new terminal)
cd frontend && npm install && cp .env.example .env && npm run dev
```

## 🔌 API Documentation

Interactive Swagger UI at **`http://localhost:8000/docs`**.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Service metadata |
| GET | `/health` | Liveness + model status + device |
| POST | `/predict` | Multipart image → prediction JSON |

```bash
curl -F "file=@lesion.jpg" http://localhost:8000/predict
```
```json
{
  "prediction": "Melanoma", "code": "mel", "confidence": 92.34,
  "risk": "Malignant", "description": "...", "recommendation": "...",
  "probabilities": { "Melanoma": 92.34, "Melanocytic Nevi": 4.1 },
  "top5": [ { "code": "mel", "name": "Melanoma", "probability": 92.34 } ],
  "prediction_time_ms": 41.0, "model_version": "v1.0.0", "val_accuracy": 86.39
}
```

**Error codes:** `415` unsupported type · `413` file too large · `400` corrupted image · `422` missing file.

## 🧠 Model

| | |
|---|---|
| Architecture | ResNet-50 (transfer learning, ImageNet-pretrained) |
| Dataset | HAM10000 (10,015 dermatoscopic images) |
| Input | 224×224 RGB, ImageNet normalization |
| Optimizer / Loss | Adam / Cross-Entropy |
| Validation accuracy | **86.39%** |
| Classes | `akiec, bcc, bkl, df, mel, nv, vasc` |

Preprocessing in `backend/app/inference.py` exactly matches the training transforms.

## ☁️ Deployment

<details><summary><b>Docker (any VM)</b></summary>

```bash
docker compose up -d --build      # api :8000, frontend :5173
```
Put it behind a reverse proxy (nginx/Caddy) with HTTPS for production.
</details>

<details><summary><b>Render (one click)</b></summary>

This repo ships a [`render.yaml`](render.yaml) blueprint. On Render → **New → Blueprint**,
point it at your fork. Set `MODEL_URL` to a release-asset URL for `best_resnet50.pth`
(the weights are not committed). The backend downloads them on first boot.
</details>

<details><summary><b>Railway</b></summary>

Create two services from the repo: **backend** (root `backend/`, Dockerfile) and
**frontend** (root `frontend/`, build `npm ci && npm run build`, serve `dist/`).
Set `VITE_API_URL` (frontend) and `MODEL_URL` + `ALLOWED_ORIGINS` (backend).
</details>

<details><summary><b>Hugging Face Spaces (optional)</b></summary>

Create a **Docker** Space using `backend/Dockerfile`, add `MODEL_URL` as a secret,
and host the frontend separately (Vercel/Netlify) pointing `VITE_API_URL` at the Space.
</details>

## ⚙️ Environment Variables

**Backend** (`backend/.env`)
```
MODEL_PATH=models/best_resnet50.pth
MODEL_URL=                 # optional: download weights on first run
DEVICE=auto                # auto | cpu | cuda
MAX_UPLOAD_MB=10
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:4173
MODEL_VERSION=v1.0.0
VAL_ACCURACY=86.39
```
**Frontend** (`frontend/.env`)
```
VITE_API_URL=http://localhost:8000
```

## 🧪 Development

```bash
# frontend
npm run lint && npm run format:check && npm run build
# backend
ruff check . && black --check . && isort --check-only . && pytest
```
All of the above run in CI on every push ([workflow](.github/workflows/ci.yml)).

## 🗺️ Roadmap

- [ ] Grad-CAM heatmap overlay on the result page
- [ ] Melanoma-threshold tuning + probability calibration
- [ ] Test-time augmentation & stronger backbones (EfficientNet / ConvNeXt)
- [ ] Auth + rate limiting for public deployment
- [ ] Prediction history & shareable results
- [ ] E2E tests (Playwright)

## 🤝 Contributing

PRs welcome! See [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md),
and [SECURITY.md](SECURITY.md). Changes are tracked in [CHANGELOG.md](CHANGELOG.md).

## 👤 Author

**Vijaay Senthil Kumar**
[GitHub @vijaay10](https://github.com/vijaay10)

## 📄 License

[MIT](LICENSE). The HAM10000 dataset is CC BY-NC 4.0 and subject to its own terms.

## 🙏 Acknowledgements

- **Dataset:** Tschandl et al., *The HAM10000 dataset*, Sci. Data 5 (2018).
- **Backbone:** He et al., *Deep Residual Learning for Image Recognition*, CVPR 2016.
- Built with PyTorch, FastAPI, React, and Vite.
