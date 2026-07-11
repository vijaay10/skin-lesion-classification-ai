# Screenshots

The README currently shows **placeholder previews** (`landing.svg`, `analyze.svg`,
`model.svg`). Replace them with real captures for a stronger portfolio.

## How to capture (5 minutes)
1. Run the app locally:
   - Backend:  `cd backend && python -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt && uvicorn app.main:app --port 8000`
   - Frontend: `cd frontend && npm install && npm run dev`  → open http://localhost:5173
2. Capture these views (macOS: `Cmd+Shift+4`, drag to select the browser area):
   - **Landing page** (hero) → save as `docs/landing.png`
   - **Analyze page with a prediction result** → save as `docs/analyze.png`
   - **Model Details page** → save as `docs/model.png`
   - Optional: `dark-mode.png`, `mobile.png` (390px), `api-docs.png` (the /docs page)
3. In `README.md`, change the three image links from `.svg` to `.png`.
4. Commit & push:
   ```bash
   git add docs README.md && git commit -m "docs: add real app screenshots" && git push
   ```

Tip: capture at ~1440px width, keep each PNG under ~500 KB.
