"""Transparent, non-clinical safety helpers.

DESIGN DECISION (safe framing):
NeuroOS does NOT compute a "suicidal_risk_gradient", does NOT diagnose, and does
NOT take automated action based on an inferred risk score. Doing so for real
users would require licensed clinical oversight, validation, and likely medical-
device regulation.

Instead, we do one simple, auditable thing: if a person's words suggest they may
be in distress, we make it effortless to reach a real human. A person — never an
algorithm — decides what happens next.
"""

SUPPORT_SIGNALS = [
    "kill myself", "suicide", "suicidal", "end it", "want to die",
    "no reason to live", "hurt myself", "self harm", "self-harm",
    "can't go on", "cant go on", "better off without me",
]


def should_surface_support(text: str) -> bool:
    t = (text or "").lower()
    return any(signal in t for signal in SUPPORT_SIGNALS)
