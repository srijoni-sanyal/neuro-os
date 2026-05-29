# SAFETY.md — read before this touches real people

NeuroOS works with people at vulnerable moments. The prototype is built to be
safe *by default*. Here is what is intentionally limited, and what must happen
before you remove those limits.

## What this prototype deliberately does NOT do
- **No suicide-risk scoring.** There is no `suicidal_risk_gradient` and no
  algorithm that rates how at-risk someone is. Instead, if a person's words
  suggest distress, the app makes human help easy to reach. A person decides
  what happens next — never the system.
- **No diagnosis.** Reflections are gentle, qualitative prompts for
  self-noticing. Nothing is mapped to DSM-5 / ICD-11 / PHQ-9 as a verdict.
- **No live payments.** Billing runs in test mode (`PAYMENTS_MODE=test`) and
  never returns a real charge link.
- **No compliance badges.** The site does not claim HIPAA / GDPR / SOC 2 / DPDP
  compliance, because those are organizational certifications, not code.

## Checklist before going live with sensitive features

**Crisis handling**
- [ ] A licensed mental-health professional reviews and signs off on the
      crisis flow and the resource list.
- [ ] Verify and localize every helpline number for each region you launch in
      (numbers in `crisisResources.ts` are starting points, not guarantees).
- [ ] Decide and document who is on the human side of any "request review"
      action, and their response-time commitment.

**Clinical / diagnostic claims**
- [ ] Keep language as wellness reflection, not diagnosis, unless you have
      clinical oversight and have assessed medical-device / SaMD regulation in
      each market (FDA, MDR, CDSCO, etc.).

**Data & privacy**
- [ ] Turn on Supabase Row Level Security before storing real user data.
- [ ] Put Data Processing Agreements (and BAAs where HIPAA applies) in place
      with every processor (Supabase, payment providers, analytics).
- [ ] Collect explicit, revocable consent; support data export and deletion.
- [ ] Only show real compliance claims after a real audit.

**Payments**
- [ ] Move off test mode only after the above, with verified webhook signature
      checks and reconciliation.

## A note on the founder's intent
The manifesto is clear: users should never feel judged, diagnosed, measured, or
reduced to a score. The choices above aren't a compromise of that vision — they
are how the product lives up to it.
