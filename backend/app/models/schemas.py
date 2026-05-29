from pydantic import BaseModel, Field
from typing import Optional, Literal


class ReflectionRequest(BaseModel):
    text: str = Field(..., max_length=4000)
    segment: Optional[Literal["student", "heartbreak_grief", "corporate_burnout"]] = None


class ReflectionResponse(BaseModel):
    validation: str
    insight: str
    invitation: str
    suggested_practice: str
    surface_support: bool  # if true, the client shows human support prominently


class CheckoutSessionPayload(BaseModel):
    user_id: str
    target_tier: Literal["premium_monthly", "premium_yearly", "enterprise", "consult"]
    currency: Literal["INR", "USD"]
    is_enterprise: bool = False
    seat_count: Optional[int] = 100


class CheckoutSessionResponse(BaseModel):
    provider: str
    mode: str            # always "test" until live review is complete
    amount_minor_units: int
    currency: str
    note: str
