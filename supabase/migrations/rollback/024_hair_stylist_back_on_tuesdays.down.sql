-- Rollback for 024: Sumita Karki off on Tuesdays again, as migration 023 set.
--
-- Side effects of running this:
--   * Hair bookings on Tuesdays close on the website and in Iris immediately,
--     with no deploy.
--   * Tuesday appointments already made stay booked. Contact those customers.
--
-- Run via: Supabase Dashboard -> SQL Editor.

BEGIN;

UPDATE stylists SET days_off = ARRAY['Tuesday', 'Friday'] WHERE name = 'Sumita Karki';

DO $$
BEGIN
  IF to_regclass('public.migrations_applied') IS NOT NULL THEN
    DELETE FROM public.migrations_applied WHERE filename = '024_hair_stylist_back_on_tuesdays.sql';
  END IF;
END $$;

COMMIT;

-- Verification:
--   SELECT name, days_off FROM stylists WHERE name = 'Sumita Karki';
--   (expect: {Tuesday,Friday})
