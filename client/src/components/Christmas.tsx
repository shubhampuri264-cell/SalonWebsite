import { Snowflake } from 'lucide-react';
import { SALON_INFO } from '@/utils/dates';
import { isChristmasSeason } from '@/utils/holiday';

// Seasonal decoration. Everything here renders nothing outside the dates in
// utils/holiday.ts. The red palette that goes with it is the
// [data-season='christmas'] block in index.css, switched on in App.tsx.

/** Greeting strip above the navbar, with a string of lights along its edge. */
export function ChristmasBanner() {
  if (!isChristmasSeason()) return null;

  return (
    <div className="bg-[#1F4A38] text-center text-sm text-white">
      <p className="px-4 pb-1 pt-2">
        Merry Christmas and a happy New Year from all of us at {SALON_INFO.name}!
      </p>
      <div className="christmas-lights" aria-hidden="true" />
    </div>
  );
}

/** left %, size px, fall seconds, delay seconds (negative: already falling on load). */
const FLAKES = [
  [3, 14, 19, -2], [11, 20, 25, -14], [19, 12, 17, -9], [27, 16, 22, -19],
  [36, 12, 20, -5], [45, 18, 26, -22], [53, 14, 18, -12], [62, 20, 24, -7],
  [70, 12, 21, -17], [78, 16, 19, -3], [86, 14, 23, -11], [94, 18, 27, -20],
] as const;

/** Slow snowfall filling the nearest positioned parent, which must clip overflow. */
export function Snowfall() {
  if (!isChristmasSeason()) return null;

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {FLAKES.map(([left, size, duration, delay]) => (
        <span
          key={left}
          className="snowflake"
          style={{ left: `${left}%`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
        >
          <Snowflake style={{ width: size, height: size }} />
        </span>
      ))}
    </div>
  );
}
