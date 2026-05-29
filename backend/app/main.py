from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.api.v1 import reflection, billing

settings = get_settings()

app = FastAPI(
    title="NeuroOS API",
    version="0.1.0",
    description="Emotional infrastructure — a non-clinical wellness companion. "
                "No diagnosis, no risk scoring, no automated escalation.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(reflection.router, prefix="/api/v1")
app.include_router(billing.router, prefix="/api/v1")


@app.get("/health")
def health():
    return {"status": "ok", "payments_mode": settings.payments_mode}
