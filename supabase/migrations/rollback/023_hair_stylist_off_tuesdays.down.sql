-- Rollback for 023: Sumita Karki bookable on Tuesdays again.
--
-- Side effects of running this:
--   * Tuesdays reopen for hair bookings with Sumita, on the website and in Iris,
--     immediately and with no deploy.
--   * Fridays stay off (migration 020).
--
-- Run via: Supabase Dashboard -> SQL Editor.

BEGIN;

UPDATE stylists SET days_off = ARRAY['Friday'] WHERE name = 'Sumita Karki';

DO $$
BEGIN
  IF to_regclass('public.migrations_applied') IS NOT NULL THEN
    DELETE FROM public.migrations_applied WHERE filename = '023_hair_stylist_off_tuesdays.sql';
  END IF;
END $$;

COMMIT;

-- Verification:
--   SELECT name, days_off FROM stylists WHERE name = 'Sumita Karki';
--   (expect: {Friday})
