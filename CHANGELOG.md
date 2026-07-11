# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/).

## [1.0.0] - 2026-07-11
### Added
- FastAPI inference backend (`/`, `/health`, `/predict`) serving a ResNet-50
  model (86.39% validation accuracy) with CPU/GPU auto-detection.
- React + TypeScript + Vite + Tailwind frontend: landing, analyze, model, about,
  and 404 pages with dark mode, animations, drag-and-drop upload, animated
  confidence ring, probability chart, and toasts.
- Grad-CAM-ready architecture, disease descriptions, and non-diagnostic disclaimer.
- Docker + docker-compose, GitHub Actions CI, linting/formatting configs.

### Fixed
- CORS now allows any localhost port (Vite port fallback).
- Object-URL memory leak in the uploader.

### Performance
- Frontend bundle code-split into vendor chunks (react, charts, motion, icons).
