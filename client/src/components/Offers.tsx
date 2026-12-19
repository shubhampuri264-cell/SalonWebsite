import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { getLiveOffers, type LiveOffer } from '@/api/promotions';

/**
 * Offers are an extra, so a failed load shows nothing rather than an error:
 * the page around them, booking included, works without them.
 */
function useLiveOffers(): LiveOffer[] {
  const [offers, setOffers] = useState<LiveOffer[]>([]);

  useEffect(() => {
    let current = true;
    getLiveOffers()
      .then((data) => { if (current) setOffers(data); })
      .catch((e) => console.error('[offers] failed to load:', e));
    return () => { current = false; };
  }, []);

  return offers;
}

/** "Holiday Offer: Wash & Blowout" -> its label and name. The label is optional. */
function splitTitle(title: string): { label: string | null; name: string } {
  const at = title.indexOf(': ');
  return at === -1
    ? { label: null, name: title }
    : { label: title.slice(0, at), name: title.slice(at + 2) };
}

/** Home page section. Renders nothing when no offer is running. */
export function OffersSection() {
  const offers = useLiveOffers();
  if (offers.length === 0) return null;

  return (
    <section className="container mx-auto px-4 pt-20 md:px-6">
      <Reveal>
        <span className="eyebrow">Limited time</span>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Special offers</h2>
      </Reveal>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {offers.map((offer, i) => {
          const { label, name } = splitTitle(offer.title);
          return (
            <Reveal key={offer.id} delay={i * 80}>
              <Link
                to="/book"
                className="card-lux card-lux--interactive group flex h-full flex-col bg-rose-50 p-6"
              >
                {label && (
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-700">
                    {label}
                  </span>
                )}
                {/* offer_text is shown exactly as the owner typed it (migration 017). */}
                <p className="mt-2.5 font-serif text-2xl font-semibold leading-tight text-rose-700">
                  {offer.offer_text}
                </p>
                <h3 className="mt-3 text-lg font-semibold">{name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {offer.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-rose-700">
                  Book now
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/** Compact list for the first booking step. Renders nothing when no offer is running. */
export function OffersPanel() {
  const offers = useLiveOffers();
  if (offers.length === 0) return null;

  return (
    <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-4 text-sm">
      <h3 className="font-semibold text-rose-700">Special offers</h3>
      <ul className="mt-3 grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {offers.map((offer) => (
          <li key={offer.id}>
            <p className="text-xs text-muted-foreground">{offer.title}</p>
            <p className="font-semibold text-rose-700">{offer.offer_text}</p>
            {offer.description && (
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{offer.description}</p>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-4 border-t border-rose-200 pt-3 text-xs text-muted-foreground">
        The prices below are our regular prices. We apply your offer at the salon.
      </p>
    </div>
  );
}
