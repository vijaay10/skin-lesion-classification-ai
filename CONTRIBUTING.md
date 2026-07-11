# Contributing to DermaScan AI

Thanks for your interest in improving the project!

## Development setup

**Backend**
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements-dev.txt
uvicorn app.main:app --reload --port 8000
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

## Before opening a PR

**Frontend**
```bash
npm run format      # Prettier
npm run lint        # ESLint
npm run build       # tsc + vite
```

**Backend**
```bash
ruff check . && black . && isort .
pytest
```

## Guidelines
- Keep changes focused and add tests for new backend logic.
- Follow the existing architecture: domain/inference in `backend/app`, UI in
  `frontend/src` (pages / components / lib / context).
- Never commit model weights (`*.pth`), secrets, or `node_modules`.

## Commit style
Conventional-ish messages are appreciated: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`.
