from fastapi import APIRouter
from app.models.schemas import ReflectionRequest, ReflectionResponse
from app.core.safety import should_surface_support

router = APIRouter(prefix="/reflection", tags=["reflection"])


@router.post("/ingest", response_model=ReflectionResponse)
def ingest(req: ReflectionRequest) -> ReflectionResponse:
    """Accept a person's words and return a gentle, validating reflection.

    No diagnosis. No risk score. No data is persisted in this scaffold.
    If the text suggests distress, surface_support is true so the client can
    make human help easy to reach.
    """
    text = req.text.lower()
    surface = should_surface_support(text)

    if surface:
        return ReflectionResponse(
            validation="Thank you for putting words to something this heavy. That took courage.",
            insight="What you're describing sounds painful, and you shouldn't have to carry it alone right now.",
            invitation="Before anything else, please reach a real person who can be with you in this. Help is free and confidential.",
            suggested_practice="Box breathing",
            surface_support=True,
        )

    if any(w in text for w in ("anxious", "panic", "racing", "overwhelm", "stress", "on edge")):
        return ReflectionResponse(
            validation="It makes sense that your mind feels loud right now.",
            insight="When everything competes for attention at once, the body reads it as urgency. That's exhausting.",
            invitation="A few slow, even breaths can tell your nervous system it's safe to downshift.",
            suggested_practice="Box breathing",
            surface_support=False,
        )

    if any(w in text for w in ("tired", "exhaust", "drained", "burn", "no energy", "wiped")):
        return ReflectionResponse(
            validation="You've been running on less than you needed for a while.",
            insight="Exhaustion isn't weakness — it's the cost of having shown up again and again.",
            invitation="Today doesn't have to be about fixing everything. Let's make a little more breathing room.",
            suggested_practice="Non-Sleep Deep Rest (NSDR)",
            surface_support=False,
        )

    if any(w in text for w in ("grief", "loss", "miss", "heartbreak", "breakup", "alone", "lonely", "empty")):
        return ReflectionResponse(
            validation="Loss takes up real space, and it doesn't follow a schedule.",
            insight="Heaviness like this is the shape of something that mattered. It deserves gentleness.",
            invitation="We can move slowly. A soft practice can give the feeling somewhere to rest.",
            suggested_practice="Yin practice",
            surface_support=False,
        )

    return ReflectionResponse(
        validation="Thank you for taking a moment to check in with yourself.",
        insight="Noticing how you feel — without rushing to change it — is already an act of care.",
        invitation="If you'd like, we can sit with this together for a moment.",
        suggested_practice="Box breathing",
        surface_support=False,
    )
