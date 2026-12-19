-- Rollback for 025: take the four holiday offers down.
--
-- Side effects of running this:
--   * The offers leave the home page, the booking page and Iris immediately,
--     with no deploy. Customers who already booked may still expect them.
--   * Rows are hidden rather than deleted, so the wording stays on record and
--     can be switched back on from Admin -> Promotions.
--
-- Run via: Supabase Dashboard -> SQL Editor.

BEGIN;

UPDATE public.promotions SET is_active = FALSE
 WHERE title LIKE 'Holiday Offer: %' AND ends_on = '2026-12-31';

DO $$
BEGIN
  IF to_regclass('public.migrations_applied') IS NOT NULL THEN
    DELETE FROM public.migrations_applied WHERE filename = '025_holiday_offers_dec_2026.sql';
  END IF;
END $$;

COMMIT;

-- Verification:
--   SELECT title, is_active FROM promotions ORDER BY created_at;
--   (expect: no active 'Holiday Offer: ...' rows)
