from fastapi import APIRouter, Request
from app.models.schemas import CheckoutSessionPayload, CheckoutSessionResponse
from app.core.config import get_settings

router = APIRouter(prefix="/billing", tags=["billing"])

# Pricing array (minor units: paise / cents).
INR_PRICES = {"consult": 9900, "premium_monthly": 59900, "premium_yearly": 249900}
USD_PRICES = {"premium_monthly": 999, "premium_yearly": 9999}
INR_PER_USD = 83  # illustrative; fetch live FX in production
ENTERPRISE_SEAT_USD = 400  # $4.00 / seat / month, in cents
MIN_SEATS = 100


@router.post("/create-session", response_model=CheckoutSessionResponse)
def create_session(payload: CheckoutSessionPayload) -> CheckoutSessionResponse:
    """Compute the charge and return a TEST-MODE session descriptor.

    SAFETY DEFAULT: this scaffold never returns live payment links. Wire real
    Stripe / Razorpay SDK calls only after clinical + legal sign-off, and keep
    PAYMENTS_MODE=test until then.
    """
    settings = get_settings()
    seats = max(payload.seat_count or MIN_SEATS, MIN_SEATS)

    if payload.currency == "INR":
        if payload.is_enterprise:
            amount = seats * ENTERPRISE_SEAT_USD * INR_PER_USD
        else:
            amount = INR_PRICES.get(payload.target_tier, INR_PRICES["premium_monthly"])
        provider = "RAZORPAY"
    else:
        if payload.is_enterprise:
            amount = seats * ENTERPRISE_SEAT_USD
        else:
            amount = USD_PRICES.get(payload.target_tier, USD_PRICES["premium_monthly"])
        provider = "STRIPE"

    return CheckoutSessionResponse(
        provider=provider,
        mode=settings.payments_mode,
        amount_minor_units=amount,
        currency=payload.currency,
        note="Test mode. No charge is made. Enable live keys only after review.",
    )


@router.post("/webhook/{provider}")
async def webhook(provider: str, request: Request):
    """Placeholder webhook receiver. In production, verify the cryptographic
    signature against your secret before trusting any event."""
    _ = await request.body()
    return {"status": "received", "provider": provider, "mode": get_settings().payments_mode}
