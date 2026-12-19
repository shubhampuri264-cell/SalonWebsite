import { useId } from 'react';

// Drawings for the Christmas theme. Purely decorative, so every one is hidden
// from assistive technology. Where and when they appear is Christmas.tsx's job.

const GREEN = '#2f6b4a';
const GREEN_DARK = '#1f5138';
const RED = '#c0303a';
const RED_DARK = '#95222c';
const GOLD = '#f0c44c';
const SNOW = '#ffffff';
const SKIN = '#f3c9a8';
const BROWN = '#8a5a35';
const INK = '#2a2224';

/** One snow-capped pine, 40 x 56, standing on y = 56. */
function Pine({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="17" y="46" width="6" height="10" fill={BROWN} />
      <path d="M20 22 38 47H2Z" fill={GREEN_DARK} />
      <path d="M20 11 34 33H6Z" fill={GREEN} />
      <path d="M20 1 30 19H10Z" fill={GREEN_DARK} />
      <path d="M20 1 25.5 11Q22.5 13 20 10.5 17.5 13 14.5 11Z" fill={SNOW} />
      <path d="M10 27 6 33H15Q12 31 10 27ZM30 27 34 33H25Q28 31 30 27Z" fill={SNOW} />
      <path d="M7 40 2 47H14Q9 45 7 40ZM33 40 38 47H26Q31 45 33 40Z" fill={SNOW} />
    </g>
  );
}

/** A row of pines standing in snow, repeated across the full width. */
export function TreeLine({ className, scale = 1 }: { className?: string; scale?: number }) {
  const id = useId();
  return (
    <svg className={className} width="100%" height={64 * scale} aria-hidden="true">
      <defs>
        <pattern
          id={id}
          width="320"
          height="64"
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${scale})`}
        >
          <Pine x={4} y={16} scale={0.7} />
          <Pine x={38} y={2} scale={0.95} />
          <Pine x={92} y={22} scale={0.6} />
          <Pine x={136} y={8} scale={0.85} />
          <Pine x={172} y={24} scale={0.55} />
          <Pine x={212} y={0} scale={1} />
          <Pine x={252} y={18} scale={0.65} />
          <Pine x={284} y={12} scale={0.75} />
          <path d="M0 54Q40 46 80 54T160 54 240 54 320 54V64H0Z" fill={SNOW} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

function Reindeer({ x, y, nose }: { x: number; y: number; nose: string }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={BROWN} strokeLinecap="round" fill="none">
      <path d="M6 21 0 30M10 22 7 32M26 21 33 28M23 22 27 32" strokeWidth="2.4" />
      <path d="M33 4Q31-2 34-6M32-1 28-4M37 4Q38-2 42-5M38.5-1 43 0" stroke="#d9b48c" strokeWidth="1.5" />
      <ellipse cx="16" cy="18" rx="12" ry="6" fill={BROWN} stroke="none" />
      <path d="M24 17 33 8" strokeWidth="6" />
      <ellipse cx="37" cy="8" rx="6" ry="3.8" fill={BROWN} stroke="none" />
      <circle cx="43" cy="8.5" r="1.9" fill={nose} stroke="none" />
      <circle cx="37" cy="6.8" r="0.9" fill={INK} stroke="none" />
      <path d="M4 15 1 12" stroke={SNOW} strokeWidth="2.6" />
      <path d="M25 11 31 17" stroke={RED} strokeWidth="2.2" />
    </g>
  );
}

/** Santa in his sleigh behind two reindeer, flying to the right. */
export function Sleigh({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 190 64" aria-hidden="true">
      <path d="M54 33Q90 40 112 30M54 33Q110 48 160 26" fill="none" stroke={GOLD} strokeWidth="1.2" />
      <Reindeer x={84} y={20} nose={INK} />
      <Reindeer x={134} y={16} nose="#ff4a4a" />
      {/* Sack of presents */}
      <path d="M12 36Q6 16 22 14 38 16 34 36Z" fill="#7a5236" />
      <path d="M17 15Q22 9 27 15" fill="none" stroke={GOLD} strokeWidth="2.4" />
      {/* Santa */}
      <path d="M34 42Q32 22 45 22 57 23 56 42Z" fill={RED} />
      <path d="M46 28 57 33" stroke={RED_DARK} strokeWidth="5" strokeLinecap="round" />
      <circle cx="58" cy="33.5" r="2.6" fill={SNOW} />
      <circle cx="46" cy="16" r="6" fill={SKIN} />
      <path d="M40 16Q40 27 48 26 54 24 52 17 49 20 46 18 43 19 40 16Z" fill={SNOW} />
      <circle cx="49" cy="14.5" r="0.9" fill={INK} />
      <path d="M39.5 12Q41 2 49 5 52 8 52.5 12Z" fill={RED} />
      <path d="M44 4Q37 3 35 9" fill="none" stroke={RED} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="35" cy="10.5" r="2.4" fill={SNOW} />
      <rect x="38.5" y="10.5" width="15" height="3.2" rx="1.6" fill={SNOW} />
      {/* Sleigh */}
      <path d="M8 26Q2 24 4 31L9 46Q11 51 18 51H58Q69 51 70 36L71 30Q64 30 62 36 60 40 54 40H22Q15 40 13 32Z" fill={RED_DARK} />
      <path d="M9 41H67" stroke={GOLD} strokeWidth="1.6" />
      <path d="M18 51V58M54 51V58M6 58H66Q78 58 77 49" fill="none" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/** [centre x, centre y, colour] */
const ORNAMENTS = [
  [84, 84, RED], [114, 90, GOLD], [72, 128, GOLD], [100, 138, '#7fb2d6'], [130, 130, RED],
  [58, 178, '#7fb2d6'], [88, 188, RED], [118, 186, GOLD], [146, 176, RED],
  [40, 232, RED], [72, 242, GOLD], [104, 244, '#7fb2d6'], [134, 240, RED], [162, 230, GOLD],
] as const;

/** Top y, bottom y and half width of each layer of branches, lowest first. */
const LAYERS = [[150, 246, 90], [106, 194, 73], [66, 144, 56], [32, 98, 39]] as const;

/** The big decorated tree, with presents at its foot. */
export function ChristmasTree({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 300" aria-hidden="true">
      <ellipse cx="100" cy="288" rx="98" ry="12" fill={SNOW} />
      <rect x="88" y="244" width="24" height="42" fill={BROWN} />
      {LAYERS.map(([top, bottom, half]) => (
        <g key={top}>
          <path d={`M100 ${top}L${100 + half} ${bottom}Q100 ${bottom + 22} ${100 - half} ${bottom}Z`} fill={GREEN_DARK} />
          <path d={`M100 ${top}L${100 + half * 0.35} ${bottom + 8}Q${100 - half * 0.4} ${bottom + 12} ${100 - half} ${bottom}Z`} fill={GREEN} />
          <path
            d={`M${100 - half} ${bottom}Q100 ${bottom + 22} ${100 + half} ${bottom}`}
            fill="none" stroke={SNOW} strokeWidth="5" strokeLinecap="round"
          />
          <path
            d={`M${100 - half * 0.6} ${bottom - (bottom - top) * 0.38}Q100 ${bottom + 4} ${100 + half * 0.74} ${bottom - (bottom - top) * 0.24}`}
            fill="none" stroke={GOLD} strokeWidth="2.5" strokeDasharray="0.1 6" strokeLinecap="round"
          />
        </g>
      ))}
      {ORNAMENTS.map(([cx, cy, fill], i) => (
        <g key={`${cx}-${cy}`} className="christmas-bulb" style={{ animationDelay: `${-(i % 5) * 0.6}s` }}>
          <circle cx={cx} cy={cy} r="6" fill={fill} />
          <circle cx={cx - 2} cy={cy - 2} r="1.7" fill={SNOW} fillOpacity="0.8" />
        </g>
      ))}
      <path
        d="M100 4 105.9 21.9 124.7 22 109.5 33.1 115.3 51 100 40 84.7 51 90.5 33.1 75.3 22 94.1 21.9Z"
        fill={GOLD} stroke="#fff4dc" strokeWidth="2" strokeLinejoin="round"
      />
      {/* Presents */}
      <g>
        <rect x="26" y="258" width="38" height="30" rx="2" fill={RED} />
        <path d="M45 258V288M26 271H64" stroke={GOLD} strokeWidth="5" />
        <path d="M45 258Q32 244 34 254 36 259 45 258 54 259 56 254 58 244 45 258Z" fill={GOLD} />
        <rect x="126" y="264" width="46" height="24" rx="2" fill="#4f86ad" />
        <path d="M149 264V288M126 275H172" stroke={SNOW} strokeWidth="5" />
        <path d="M149 264Q136 250 138 260 140 265 149 264 158 265 160 260 162 250 149 264Z" fill={SNOW} />
        <rect x="70" y="268" width="26" height="20" rx="2" fill={GOLD} />
        <path d="M83 268V288" stroke={RED} strokeWidth="4" />
      </g>
    </svg>
  );
}

/** Santa standing and waving. */
export function Santa({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 130 180" aria-hidden="true">
      <ellipse cx="62" cy="172" rx="50" ry="7" fill={SNOW} />
      {/* Legs and boots */}
      <path d="M42 132H60V158H42ZM66 132H84V158H66Z" fill={RED_DARK} />
      <path d="M40 154H61V172H32Q32 163 40 162ZM65 154H86V162Q94 163 94 172H65Z" fill={INK} />
      {/* Waving arm, behind the coat */}
      <g className="santa-wave">
        <path d="M86 92 110 62" stroke={RED} strokeWidth="17" strokeLinecap="round" />
        <path d="M105 56 119 68" stroke={SNOW} strokeWidth="8" strokeLinecap="round" />
        <circle cx="117" cy="53" r="9" fill={GREEN} />
      </g>
      {/* Coat */}
      <path d="M36 82Q63 66 90 82 106 112 98 140H28Q20 112 36 82Z" fill={RED} />
      <path d="M26 138H100" stroke={SNOW} strokeWidth="11" strokeLinecap="round" />
      <path d="M63 84V134" stroke={SNOW} strokeWidth="8" />
      <path d="M24 116H102" stroke={INK} strokeWidth="10" />
      <rect x="54" y="109" width="18" height="14" rx="2" fill="none" stroke={GOLD} strokeWidth="4" />
      {/* Resting arm */}
      <path d="M36 92 20 118" stroke={RED_DARK} strokeWidth="17" strokeLinecap="round" />
      <path d="M11 117 25 126" stroke={SNOW} strokeWidth="8" strokeLinecap="round" />
      <circle cx="14" cy="131" r="9" fill={GREEN} />
      {/* Head */}
      <circle cx="63" cy="52" r="23" fill={SKIN} />
      <path d="M38 50Q34 94 63 98 92 94 88 50 84 62 74 62 63 56 52 62 42 62 38 50Z" fill={SNOW} />
      <path d="M63 66Q50 60 44 70 54 76 63 69 72 76 82 70 76 60 63 66Z" fill="#f1ece6" />
      <path d="M57 75Q63 80 69 75" fill="none" stroke={RED_DARK} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="63" cy="60" r="4.5" fill="#e58f7b" />
      <circle cx="54" cy="51" r="2.6" fill={INK} />
      <circle cx="72" cy="51" r="2.6" fill={INK} />
      <circle cx="47" cy="58" r="4" fill="#eb9d8e" fillOpacity="0.7" />
      <circle cx="79" cy="58" r="4" fill="#eb9d8e" fillOpacity="0.7" />
      {/* Hat */}
      <path d="M39 40Q42 8 70 10 90 14 101 36 88 28 84 40Z" fill={RED} />
      <circle cx="101" cy="39" r="7" fill={SNOW} />
      <path d="M40 40H86" stroke={SNOW} strokeWidth="11" strokeLinecap="round" />
    </svg>
  );
}
