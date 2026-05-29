// Safe, transparent, on-device reflection logic.
//
// SAFE FRAMING: This is intentionally NOT a clinical model. It does not score
// suicide risk, diagnose, or categorize. It produces a warm, validating
// reflection and — if the text suggests someone may be struggling — it gently
// surfaces human support. No automated risk gradient, no escalation decisions.

const supportSignals = [
  "kill myself", "suicide", "suicidal", "end it", "want to die",
  "no reason to live", "hurt myself", "self harm", "self-harm",
  "can't go on", "cant go on", "better off without me",
];

export type Reflection = {
  validation: string;
  insight: string;
  invitation: string;
  suggestPractice: "NSDR" | "Box breathing" | "Yin practice";
  surfaceSupport: boolean; // true => show human support prominently
};

export function reflect(text: string): Reflection {
  const t = text.toLowerCase();

  const surfaceSupport = supportSignals.some((s) => t.includes(s));

  const tired = /(tired|exhaust|drained|burn|no energy|so done|wiped)/.test(t);
  const anxious = /(anxious|panic|racing|overwhelm|stress|can't stop|cant stop|on edge)/.test(t);
  const grief = /(grief|loss|miss|heartbreak|broke up|breakup|alone|lonely|empty)/.test(t);

  if (surfaceSupport) {
    return {
      validation:
        "Thank you for putting words to something this heavy. That took courage.",
      insight:
        "What you're describing sounds painful, and you shouldn't have to carry it by yourself right now.",
      invitation:
        "Before anything else, I'd gently encourage you to reach a real person who can sit with you in this. The button below connects you, free and confidential.",
      suggestPractice: "Box breathing",
      surfaceSupport: true,
    };
  }

  if (anxious) {
    return {
      validation: "It makes sense that your mind feels loud right now.",
      insight:
        "When everything competes for attention at once, the body often reads it as urgency. That's exhausting, even when nothing is 'wrong'.",
      invitation:
        "A few slow, even breaths can tell your nervous system it's safe to downshift. No need to fix everything — just this next minute.",
      suggestPractice: "Box breathing",
      surfaceSupport: false,
    };
  }

  if (tired) {
    return {
      validation: "You've been running on less than you needed for a while.",
      insight:
        "Exhaustion isn't weakness — it's the cost of having shown up, again and again. Your system is asking for recovery, not more effort.",
      invitation:
        "Today doesn't have to be about fixing everything. Let's just make a little more breathing room.",
      suggestPractice: "NSDR",
      surfaceSupport: false,
    };
  }

  if (grief) {
    return {
      validation: "Loss takes up real space, and it doesn't follow a schedule.",
      insight:
        "Heaviness like this is the shape of something that mattered. It deserves gentleness, not a deadline.",
      invitation:
        "We can move slowly. A short, soft practice can give the feeling somewhere to rest.",
      suggestPractice: "Yin practice",
      surfaceSupport: false,
    };
  }

  return {
    validation: "Thank you for taking a moment to check in with yourself.",
    insight:
      "Noticing how you feel — without rushing to change it — is already a meaningful act of care.",
    invitation:
      "If you'd like, we can sit with this for a moment together before you go on with your day.",
    suggestPractice: "Box breathing",
    surfaceSupport: false,
  };
}
