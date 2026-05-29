// Crisis resources surfaced to users in distress.
// IMPORTANT (safe framing): NeuroOS never scores or diagnoses risk. It simply
// makes human help easy to reach, always. Verify and localize these numbers
// for every region you launch in before going live.
export type Resource = {
  region: string;
  name: string;
  contact: string;
  note?: string;
  href?: string;
};

export const crisisResources: Resource[] = [
  {
    region: "India",
    name: "Tele-MANAS (Govt. of India)",
    contact: "14416 / 1-800-891-4416",
    note: "Free, 24x7, multilingual mental health support.",
    href: "tel:14416",
  },
  {
    region: "India",
    name: "iCall (TISS)",
    contact: "9152987821",
    note: "Counsellor-led psychosocial support, Mon–Sat.",
    href: "tel:9152987821",
  },
  {
    region: "India",
    name: "Vandrevala Foundation",
    contact: "1860-2662-345",
    note: "24x7 free mental health helpline.",
    href: "tel:18602662345",
  },
  {
    region: "United States",
    name: "988 Suicide & Crisis Lifeline",
    contact: "Call or text 988",
    note: "24x7 confidential support.",
    href: "tel:988",
  },
  {
    region: "Worldwide",
    name: "Find A Helpline",
    contact: "findahelpline.com",
    note: "Free, confidential helplines in 130+ countries.",
    href: "https://findahelpline.com",
  },
];
