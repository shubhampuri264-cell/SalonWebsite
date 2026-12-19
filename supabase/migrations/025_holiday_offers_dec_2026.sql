-- Migration 025: four holiday offers, running through 2026-12-31.
--
-- Wording and dates from the owner, 2026-12-18. The home page, the first
-- booking step and Iris all read this table, and each offer drops off all three
-- by itself after its last day in New York. Edit or hide any of them earlier
-- from Admin -> Promotions.
--
-- "Holiday Offer: " at the front of a title is shown as a small label on the
-- home page cards. The end date is repeated in description because Iris shows
-- that text but not ends_on: change both together.
--
-- offer_text names its own condition ("... with your wash and blowout") because
-- Iris can quote it without the description.
--
-- Discounts are applied at the salon. Nothing here changes services.price_min.
--
-- Safe to apply before the code deploy: Iris starts quoting the offers straight
-- away, and the website shows them once the code that reads them is live.
--
-- Idempotent: safe to re-run.
--
-- Run via: Supabase Dashboard -> SQL Editor.

BEGIN;

-- Migration 017's stand-in, which would otherwise sit next to the real offers.
UPDATE public.promotions SET is_active = FALSE WHERE title = 'No current offers';

-- created_at is staggered because the website lists same-day offers by it, and
-- NOW() is one value for the whole transaction.
INSERT INTO public.promotions (title, offer_text, description, starts_on, ends_on, created_at)
SELECT v.title, v.offer_text, v.description, '2026-12-18'::date, '2026-12-31'::date,
       NOW() + v.position * INTERVAL '1 second'
  FROM (VALUES
    (1, 'Holiday Offer: Brow Lamination & Lash Lifting',
        'Only $50 each',
        '$50 for brow lamination and $50 for lash lifting. Through December 31.'),
    (2, 'Holiday Offer: Highlights, Balayage & Keratin Treatment',
        '20% off',
        'Taken off the regular price of each service. Through December 31.'),
    (3, 'Holiday Offer: Wash & Blowout',
        'Free eyebrow threading with your wash and blowout',
        'Listed as Blowdry on our menu. Through December 31.'),
    (4, 'Holiday Offer: Single Process & Roots Touch-Up',
        'Free blowdry with your single process or roots touch-up',
        'Listed as Single Process Color on our menu. Through December 31.')
  ) AS v(position, title, offer_text, description)
 WHERE NOT EXISTS (SELECT 1 FROM public.promotions p WHERE p.title = v.title);

DO $$
BEGIN
  IF to_regclass('public.migrations_applied') IS NOT NULL THEN
    INSERT INTO public.migrations_applied (filename) VALUES ('025_holiday_offers_dec_2026.sql')
    ON CONFLICT (filename) DO NOTHING;
  ELSE
    RAISE NOTICE 'migrations_applied not found -- skipping ledger entry. Apply 000_migrations_ledger.sql, then re-run this file to record it.';
  END IF;
END $$;

COMMIT;

-- Verification:
--   SELECT title, offer_text, starts_on, ends_on, is_active
--     FROM promotions ORDER BY created_at;
--   (expect: 'No current offers' inactive, then the four holiday offers active,
--    2026-12-18 to 2026-12-31)
