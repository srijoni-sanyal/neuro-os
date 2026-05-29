-- =====================================================================
-- NeuroOS — Supabase / PostgreSQL schema (v1, safe-framed)
-- =====================================================================
-- DESIGN DECISION: This schema intentionally removes the original
-- "suicidal_risk_gradient" auto-scoring field. NeuroOS does not store or act
-- on an algorithmic suicide-risk score. Where support may be needed, a human
-- reviews — never an automated trigger. Diagnostic fields are reframed as
-- gentle, qualitative wellbeing reflections, not clinical measures.
-- =====================================================================

-- Optional: vector extension for future, reviewed RAG features (not used in v1)
-- CREATE EXTENSION IF NOT EXISTS vector;

CREATE TYPE user_segment_type AS ENUM ('student', 'heartbreak_grief', 'corporate_burnout');
CREATE TYPE tier_type AS ENUM ('freemium', 'premium_monthly', 'premium_yearly', 'enterprise');

CREATE TABLE users (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email         VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    segment       user_segment_type NOT NULL,
    current_tier  tier_type DEFAULT 'freemium',
    -- consent is explicit and revocable; nothing is processed without it
    consent_given_at TIMESTAMPTZ,
    created_at    TIMESTAMPTZ DEFAULT now(),
    updated_at    TIMESTAMPTZ DEFAULT now()
);

-- Gentle, qualitative wellbeing reflections (NOT clinical scores / diagnoses).
-- Stored only with consent; users can delete at any time.
CREATE TABLE wellbeing_reflections (
    id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id            UUID REFERENCES users(id) ON DELETE CASCADE,
    captured_at        TIMESTAMPTZ DEFAULT now(),
    -- 0-100 self-noticing signals framed as "room to recover", never verdicts
    recovery_room      NUMERIC(5,2) CHECK (recovery_room BETWEEN 0 AND 100),
    steadiness         NUMERIC(5,2) CHECK (steadiness BETWEEN 0 AND 100),
    load_carried       NUMERIC(5,2) CHECK (load_carried BETWEEN 0 AND 100),
    -- whether the app made human support easy to reach for this entry
    support_surfaced   BOOLEAN DEFAULT FALSE,
    -- a PERSON, not the system, sets this when follow-up is appropriate
    human_review_requested BOOLEAN DEFAULT FALSE
);
CREATE INDEX idx_reflections_user_time ON wellbeing_reflections(user_id, captured_at DESC);

-- Corporate B2B: only ever aggregated, privacy-preserving metrics.
CREATE TABLE enterprise_tenants (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_name VARCHAR(255) NOT NULL,
    allocated_seats   INT NOT NULL CHECK (allocated_seats >= 100),
    contract_start    TIMESTAMPTZ,
    contract_end      TIMESTAMPTZ
);

CREATE TABLE enterprise_aggregate_snapshots (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id           UUID REFERENCES enterprise_tenants(id) ON DELETE CASCADE,
    captured_at         TIMESTAMPTZ DEFAULT now(),
    -- aggregated only; never traceable to an individual
    collective_recovery_room NUMERIC(5,2),
    team_wellbeing_summary   JSONB NOT NULL
);

-- Transactions — webhooks land here. Test mode until live review.
CREATE TABLE financial_ledger (
    id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id               UUID REFERENCES users(id) ON DELETE SET NULL,
    tenant_id             UUID REFERENCES enterprise_tenants(id) ON DELETE SET NULL,
    gateway_provider      VARCHAR(50) NOT NULL,           -- 'STRIPE' | 'RAZORPAY'
    transaction_reference VARCHAR(255) UNIQUE NOT NULL,
    currency              VARCHAR(3) NOT NULL,
    amount_minor_units    INT NOT NULL,                   -- paise / cents
    payment_status        VARCHAR(50) NOT NULL,
    mode                  VARCHAR(10) NOT NULL DEFAULT 'test',
    settled_at            TIMESTAMPTZ DEFAULT now()
);
