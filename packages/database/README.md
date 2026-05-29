# NeuroOS Database (Supabase / PostgreSQL)

`migrations/0001_init.sql` creates the v1 schema. `seed.sql` adds demo rows.

## Apply with the Supabase CLI
```bash
supabase db push          # or run the SQL in the Supabase SQL editor
```

## Safe-framing notes
- No `suicidal_risk_gradient`. NeuroOS never stores or acts on an algorithmic
  suicide-risk score.
- Reflection fields are qualitative self-noticing signals, not diagnoses.
- `human_review_requested` is set by a person, never automatically.
- Turn on Row Level Security (RLS) before storing any real user data, and put a
  DPA/BAA in place with your processors first.
