import { Snowflake } from 'lucide-react';
import { ChristmasTree, Santa, Sleigh, TreeLine } from '@/components/ChristmasArt';
import { SALON_INFO } from '@/utils/dates';
import { isChristmasSeason } from '@/utils/holiday';
import { cn } from '@/utils/cn';

// Seasonal decoration. Everything here renders nothing outside the dates in
// utils/holiday.ts. The red palette that goes with it is the
// [data-season='christmas'] block in index.css, switched on in App.tsx.

/** Night scene above the navbar: lights, falling snow, Santa's sleigh and pines. */
export function ChristmasBanner() {
  if (!isChristmasSeason()) return null;

  return (
    <div className="relative overflow-hidden bg-linear-to-b from-[#0f2a2e] to-[#1f4a38] text-center text-white">
      <div className="christmas-lights" aria-hidden="true" />
      <Snowfall count={34} seconds={7} className="text-white/60" />
      <div className="sleigh" aria-hidden="true">
        <Sleigh className="sleigh-bob w-36 sm:w-44" />
      </div>
      <p className="relative mx-auto max-w-xs px-4 pt-12 font-serif text-base font-semibold leading-snug sm:max-w-none sm:pt-14 sm:text-xl">
        Merry Christmas and a happy New Year from all of us at {SALON_INFO.name}!
      </p>
      <TreeLine className="relative -mb-px mt-1 block" scale={0.8} />
    </div>
  );
}

interface SnowfallProps {
  count: number;
  /** How long an average flake takes from top to bottom. */
  seconds: number;
  className?: string;
}

/**
 * Snow filling the nearest positioned parent, which must clip overflow. The
 * multipliers only scatter the flakes; being fixed, they never jump on re-render.
 */
export function Snowfall({ count, seconds, className }: SnowfallProps) {
  if (!isChristmasSeason()) return null;

  return (
    <div className={cn('pointer-events-none absolute inset-0', className)} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const size = 8 + ((i * 7) % 5) * 3;
        const duration = seconds * (0.75 + ((i * 3) % 7) / 12);
        return (
          <span
            key={i}
            // Half as many on phones, where they would crowd the text.
            className={cn('snowflake', i % 2 === 1 && 'max-sm:hidden')}
            style={{
              left: `${(i * 61.8) % 100}%`,
              animationDuration: `${duration}s`,
              animationDelay: `${-((i * 0.37) % 1) * duration}s`,
            }}
          >
            <Snowflake style={{ width: size, height: size }} />
          </span>
        );
      })}
    </div>
  );
}

/** The big tree with Santa beside it, standing at the foot of the hero photo. */
export function ChristmasCorner() {
  if (!isChristmasSeason()) return null;

  return (
    <div className="pointer-events-none absolute -bottom-6 -left-3 flex items-end lg:-left-8" aria-hidden="true">
      <ChristmasTree className="w-32 drop-shadow-lg sm:w-48 lg:w-64" />
      <Santa className="-ml-4 w-16 drop-shadow-lg sm:w-24 lg:-ml-6 lg:w-32" />
    </div>
  );
}

/** A row of snowy pines between two blocks of a page. */
export function ChristmasTreeLine() {
  if (!isChristmasSeason()) return null;
  // The pale sky is what makes the white snow caps visible on the cream page.
  return (
    <TreeLine
      className="relative -mb-px block bg-linear-to-b from-transparent to-[#bcd3df] pt-6 box-content"
      scale={1.4}
    />
  );
}
