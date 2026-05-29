-- Illustrative seed data for local development only.
INSERT INTO users (email, password_hash, segment, current_tier, consent_given_at)
VALUES ('demo@neuroos.local', 'dev-placeholder-hash', 'corporate_burnout', 'freemium', now());

INSERT INTO wellbeing_reflections (user_id, recovery_room, steadiness, load_carried, support_surfaced)
SELECT id, 38, 72, 64, FALSE FROM users WHERE email = 'demo@neuroos.local';
