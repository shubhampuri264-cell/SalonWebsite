import type { VercelRequest, VercelResponse } from '@vercel/node';
import { z } from 'zod';
import { supabaseAdmin } from './_lib/supabase';
import { salonToday } from './_lib/dates';

// Serves two public, read-only resources, selected by ?resource=. Promotions
// share this file because the Vercel Hobby plan caps the project at 12
// functions and all 12 are in use (api/admin/services.ts does the same).
const querySchema = z.object({
  resource: z.enum(['services', 'promotions']).default('services'),
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const parsed = querySchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid query params', details: parsed.error.flatten() });
  }
  if (parsed.data.resource === 'promotions') return livePromotions(res);

  const { data, error } = await supabaseAdmin
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('category')
    .order('name');

  if (error) return res.status(500).json({ error: error.message });
  return res.json(data);
}

/**
 * Offers running today in the salon's timezone: the same rule Iris applies
 * (fetchLivePromotions in supabase/functions/chat/catalog.ts). Only the
 * customer-facing columns are returned.
 */
async function livePromotions(res: VercelResponse) {
  const today = salonToday();
  const { data, error } = await supabaseAdmin
    .from('promotions')
    .select('id, title, description, offer_text')
    .eq('is_active', true)
    .lte('starts_on', today)
    .or(`ends_on.is.null,ends_on.gte.${today}`)
    .order('starts_on', { ascending: false })
    .order('created_at');

  if (error) {
    console.error('[services] promotions query failed:', error.message);
    return res.status(500).json({ error: 'Could not load offers' });
  }
  return res.json(data);
}
