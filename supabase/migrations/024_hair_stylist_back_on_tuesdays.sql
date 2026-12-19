-- Migration 024: Sumita Karki (hair stylist) is bookable on Tuesdays again.
--
-- Reverses migration 023 at the owner's request (2026-12-18). Fridays stay off
-- as set by migration 020. A forward migration rather than 023's rollback file:
-- 023 really did run in production from 2026-12-06, and removing its ledger row
-- would list it as pending and invite someone to apply it again.
--
-- Data only, no deploy: stylists.days_off is read live by GET /api/availability,
-- the booking and reschedule write paths, the booking calendar and Iris.
--
-- Idempotent: safe to re-run.
--
-- Run via: Supabase Dashboard -> SQL Editor.

BEGIN;

DO $$
BEGIN
  -- Fail loudly rather than quietly updating nothing: a no-op here leaves
  -- Tuesdays closed while the owner believes they are open.
  IF NOT EXISTS (SELECT 1 FROM stylists WHERE name = 'Sumita Karki') THEN
    RAISE EXCEPTION 'Stylist "Sumita Karki" not found in stylists table';
  END IF;

  UPDATE stylists SET days_off = ARRAY['Friday'] WHERE name = 'Sumita Karki';
END $$;

DO $$
BEGIN
  IF to_regclass('public.migrations_applied') IS NOT NULL THEN
    INSERT INTO public.migrations_applied (filename) VALUES ('024_hair_stylist_back_on_tuesdays.sql')
    ON CONFLICT (filename) DO NOTHING;
  ELSE
    RAISE NOTICE 'migrations_applied not found -- skipping ledger entry. Apply 000_migrations_ledger.sql, then re-run this file to record it.';
  END IF;
END $$;

COMMIT;

-- Verification:
--   SELECT name, days_off FROM stylists ORDER BY name;
--   (expect: Sazana Aryal {}, Sumita Karki {Friday})
