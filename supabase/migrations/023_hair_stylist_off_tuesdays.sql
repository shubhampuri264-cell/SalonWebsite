-- Migration 023: Sumita Karki (hair stylist) is also off on Tuesdays.
--
-- The owner asked for Tuesdays to stop being bookable with Sumita from the week
-- of 2026-12-07 (first Tuesday off: 2026-12-08), with no end date. Fridays stay
-- off as set by migration 020. Sumita is the only stylist mapped to hair
-- services (stylist_services, migration 018), so this closes hair bookings on
-- Tuesdays entirely, including "Anyone" requests. Sazana Aryal and the salon's
-- opening hours are unchanged.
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
  -- Tuesdays bookable while the website says they are not.
  IF NOT EXISTS (SELECT 1 FROM stylists WHERE name = 'Sumita Karki') THEN
    RAISE EXCEPTION 'Stylist "Sumita Karki" not found in stylists table';
  END IF;

  -- Week order, so the customer note reads "Tuesdays and Fridays".
  UPDATE stylists SET days_off = ARRAY['Tuesday', 'Friday'] WHERE name = 'Sumita Karki';
END $$;

DO $$
BEGIN
  IF to_regclass('public.migrations_applied') IS NOT NULL THEN
    INSERT INTO public.migrations_applied (filename) VALUES ('023_hair_stylist_off_tuesdays.sql')
    ON CONFLICT (filename) DO NOTHING;
  ELSE
    RAISE NOTICE 'migrations_applied not found -- skipping ledger entry. Apply 000_migrations_ledger.sql, then re-run this file to record it.';
  END IF;
END $$;

COMMIT;

-- Verification:
--
--   SELECT name, days_off FROM stylists ORDER BY name;
--   (expect: Sazana Aryal {}, Sumita Karki {Tuesday,Friday})
--
--   Bookings this does NOT touch -- existing Tuesday appointments with Sumita
--   stay booked (there were none on 2026-12-06). List them so the owner can
--   contact or move each one:
--     SELECT a.appointment_date, a.appointment_time, a.client_name, a.client_phone
--       FROM appointments a
--       JOIN stylists s ON s.id = a.stylist_id
--      WHERE s.name = 'Sumita Karki'
--        AND a.status <> 'cancelled'
--        AND a.appointment_date >= CURRENT_DATE
--        AND EXTRACT(ISODOW FROM a.appointment_date) = 2
--      ORDER BY a.appointment_date, a.appointment_time;
