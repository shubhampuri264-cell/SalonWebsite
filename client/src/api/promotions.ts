import { apiFetch } from './client';
import type { Promotion } from '@luxe/shared';

/** The customer-facing part of a promotion. */
export type LiveOffer = Pick<Promotion, 'id' | 'title' | 'description' | 'offer_text'>;

/** Offers running today. Managed in Admin -> Promotions. */
export function getLiveOffers(): Promise<LiveOffer[]> {
  return apiFetch<LiveOffer[]>('/api/services?resource=promotions');
}
