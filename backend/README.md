# NeuroOS Backend (FastAPI scaffold)

A small, honest scaffold. It deliberately does **not** diagnose, score risk, or
escalate automatically. It returns gentle reflections and, when words suggest
distress, tells the client to surface human support.

## Run locally
```bash
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env        # then edit values
uvicorn app.main:app --reload --port 8000
```
Open http://localhost:8000/docs for the interactive API.

## Endpoints
- `GET  /health`
- `POST /api/v1/reflection/ingest`
- `POST /api/v1/billing/create-session`  (test mode only)
- `POST /api/v1/billing/webhook/{provider}`

## Notes
- Payments stay in **test mode** (`PAYMENTS_MODE=test`) until clinical + legal review.
- Add real Supabase persistence in `app/services/` once your data-handling
  agreements (DPA/BAA) are in place.
