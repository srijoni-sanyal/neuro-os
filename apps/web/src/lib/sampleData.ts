// Sample, illustrative data for the dashboard demo. No real user data.
export const segments = [
  {
    id: "student",
    label: "Student life",
    blurb: "Deadlines, comparison, and the quiet weight of expectation.",
    tone: "mauve" as const,
  },
  {
    id: "heartbreak_grief",
    label: "Heartbreak & grief",
    blurb: "Loss takes its own time. We'll move at yours.",
    tone: "rose" as const,
  },
  {
    id: "corporate_burnout",
    label: "Work burnout",
    blurb: "When the days blur and the rest never quite lands.",
    tone: "sage" as const,
  },
];

export const reflections = [
  {
    title: "Room to recover",
    value: 38,
    tone: "sage" as const,
    reflection:
      "Your week has had more demand than recovery. That's not a failing — it's a signal. A slower evening could help things settle.",
  },
  {
    title: "Carrying a lot",
    value: 64,
    tone: "mauve" as const,
    reflection:
      "There's been a steady load lately. You've been managing it quietly. Naming one thing you can set down might lighten tomorrow.",
  },
  {
    title: "Steadiness returning",
    value: 72,
    tone: "rose" as const,
    reflection:
      "The last few days felt a little more grounded. Small, kind routines seem to be taking hold. Worth protecting.",
  },
];

export const practices = [
  {
    name: "Non-Sleep Deep Rest (NSDR)",
    minutes: 10,
    forWhat: "When exhaustion is high and sleep hasn't been enough.",
    tone: "mauve" as const,
  },
  {
    name: "Box breathing",
    minutes: 4,
    forWhat: "When the mind is racing and the chest feels tight.",
    tone: "sage" as const,
  },
  {
    name: "Yin practice",
    minutes: 15,
    forWhat: "When grief or heaviness needs somewhere to soften.",
    tone: "rose" as const,
  },
];
