import React from 'react';

export function SunburstMandala({
  className = 'w-8 h-8 text-[#c9923d]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="7" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="32" cy="32" r="3" fill="currentColor" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 32 + Math.cos(angle) * 10;
        const y1 = 32 + Math.sin(angle) * 10;
        const x2 = 32 + Math.cos(angle) * (i % 2 === 0 ? 27 : 20);
        const y2 = 32 + Math.sin(angle) * (i % 2 === 0 ? 27 : 20);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth={i % 2 === 0 ? '1.3' : '0.9'}
            strokeLinecap="round"
          />
        );
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = ((i * 45 + 22.5) * Math.PI) / 180;
        const cx = 32 + Math.cos(angle) * 23;
        const cy = 32 + Math.sin(angle) * 23;
        return <circle key={`d-${i}`} cx={cx} cy={cy} r="1.4" fill="currentColor" />;
      })}
    </svg>
  );
}

/**
 * Refined antique gold sacred Lord Ganesha emblem in delicate classical line-art.
 */
export function GaneshaEmblem({ className = 'w-16 h-20' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      className={className}
      aria-label="Lord Ganesha sacred emblem"
    >
      <defs>
        <linearGradient id="ganeshaGold" x1="20" y1="10" x2="100" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8e5814" />
          <stop offset="45%" stopColor="#d9a148" />
          <stop offset="78%" stopColor="#b0741f" />
          <stop offset="100%" stopColor="#7b480e" />
        </linearGradient>
      </defs>
      {/* Delicate outer lotus halo */}
      <circle cx="60" cy="64" r="46" stroke="url(#ganeshaGold)" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.65" />
      <path d="M40 16 L60 6 L80 16" stroke="url(#ganeshaGold)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Crown (Mukut) */}
      <path
        d="M44 38 C46 26, 52 18, 60 14 C68 18, 74 26, 76 38 Z"
        stroke="url(#ganeshaGold)"
        strokeWidth="2.1"
        fill="rgba(217,161,72,0.12)"
      />
      <path d="M47 32 Q60 27 73 32" stroke="url(#ganeshaGold)" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="60" cy="24" r="2.2" fill="url(#ganeshaGold)" />
      {/* Tilak */}
      <path d="M55 42 C57 49, 63 49, 65 42" stroke="url(#ganeshaGold)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="60" cy="45" r="1.4" fill="#b84a39" />
      {/* Ears */}
      <path
        d="M42 46 C26 42, 16 54, 20 68 C23 78, 34 80, 41 72"
        stroke="url(#ganeshaGold)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="rgba(217,161,72,0.08)"
      />
      <path
        d="M78 46 C94 42, 104 54, 100 68 C97 78, 86 80, 79 72"
        stroke="url(#ganeshaGold)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="rgba(217,161,72,0.08)"
      />
      {/* Head & curving trunk */}
      <path
        d="M42 42 C42 36, 78 36, 78 42 C80 54, 76 66, 68 72 C64 76, 62 84, 65 92 C68 99, 62 108, 52 106 C44 104, 42 96, 48 92 C52 90, 56 92, 54 96"
        stroke="url(#ganeshaGold)"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Calm eyes */}
      <path d="M48 56 Q52 54 55 56" stroke="url(#ganeshaGold)" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M65 56 Q68 54 72 56" stroke="url(#ganeshaGold)" strokeWidth="1.7" strokeLinecap="round" />
      {/* Belly flourish */}
      <path
        d="M42 82 C31 90, 30 112, 46 120 C58 126, 74 124, 84 114 C92 106, 90 92, 78 82"
        stroke="url(#ganeshaGold)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="rgba(217,161,72,0.07)"
      />
      {/* Lotus base */}
      <path
        d="M28 124 Q44 118 60 124 Q76 118 92 124 Q76 132 60 130 Q44 132 28 124 Z"
        stroke="url(#ganeshaGold)"
        strokeWidth="1.7"
        fill="rgba(217,161,72,0.14)"
      />
      <circle cx="60" cy="112" r="2" fill="url(#ganeshaGold)" opacity="0.8" />
    </svg>
  );
}

/**
 * Ornate scalloped arch divider transitioning seamlessly between parchment & maroon sections.
 */
export function ScallopedArchEdge({
  fill = '#f3e2ce',
  flip = false,
  className = '',
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 72"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 md:h-16 block"
      >
        <path
          d="M0,72 L0,46 C60,46 90,12 160,12 C230,12 260,46 320,46 C380,46 420,4 500,4 C560,4 585,0 600,0 C615,0 640,4 700,4 C780,4 820,46 880,46 C940,46 970,12 1040,12 C1110,12 1140,46 1200,46 L1200,72 Z"
          fill={fill}
        />
        <path
          d="M0,48 C60,48 90,14 160,14 C230,14 260,48 320,48 C380,48 420,6 500,6 C560,6 585,2 600,2 C615,2 640,6 700,6 C780,6 820,48 880,48 C940,48 970,14 1040,14 C1110,14 1140,48 1200,48"
          fill="none"
          stroke="#c9923d"
          strokeWidth="1.8"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}

/**
 * Embossed antique gold wax seal medallion with dynamic couple monogram.
 */
export function GoldWaxSeal({
  groomInitial,
  brideInitial,
  size = 'lg',
  className = '',
}: {
  groomInitial: string;
  brideInitial: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const dims =
    size === 'sm'
      ? 'w-14 h-14 text-base'
      : size === 'md'
        ? 'w-20 h-20 text-xl'
        : 'w-28 h-28 sm:w-32 sm:h-32 text-2xl sm:text-3xl';

  return (
    <div
      className={`relative rounded-full flex items-center justify-center select-none ${dims} ${className}`}
      style={{
        background:
          'radial-gradient(circle at 32% 28%, #f8df9b 0%, #dfb059 38%, #b97d28 76%, #885414 100%)',
        boxShadow:
          'inset 0 2px 6px rgba(255,248,220,0.7), inset 0 -4px 10px rgba(92,50,8,0.45), 0 12px 30px rgba(61,19,16,0.28)',
      }}
      aria-label={`${groomInitial} and ${brideInitial} monogram seal`}
    >
      <div
        className="w-[84%] h-[84%] rounded-full border border-[#7c490d]/45 flex flex-col items-center justify-center"
        style={{
          boxShadow: 'inset 0 1px 4px rgba(102,57,10,0.35)',
        }}
      >
        <div className="font-serif italic font-semibold tracking-wider text-[#5b3307] leading-none flex items-center gap-0.5">
          <span>{groomInitial}</span>
          <span className="text-[0.65em] font-normal opacity-80">&amp;</span>
          <span>{brideInitial}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Ambient drifting golden dust motes & faint warm petals across sections.
 */
export function FloatingGoldPetals({
  count = 14,
  tone = 'gold',
}: {
  count?: number;
  tone?: 'gold' | 'light';
}) {
  const particles = React.useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: `${((i * 19 + 7) % 94) + 3}%`,
        top: `${((i * 29 + 11) % 86) + 8}%`,
        size: 3 + (i % 4) * 1.4,
        duration: 8 + (i % 5) * 2.4,
        delay: (i * 0.7) % 6,
      })),
    [count]
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full animate-float-dust"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size * (p.id % 3 === 0 ? 1.5 : 1)}px`,
            background:
              tone === 'gold'
                ? 'radial-gradient(circle, rgba(247,214,132,0.9) 0%, rgba(201,146,61,0.2) 100%)'
                : 'radial-gradient(circle, rgba(255,244,218,0.85) 0%, rgba(255,220,160,0.15) 100%)',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Corner marigold garland overlays used subtly on hero frame edges.
 */
export function HangingGarlands() {
  return (
    <>
      <div
        className="absolute top-0 left-3 sm:left-8 flex gap-2.5 pointer-events-none select-none z-10 animate-gentle-sway"
        aria-hidden="true"
      >
        {[6, 4, 7].map((beads, col) => (
          <div key={col} className="flex flex-col items-center gap-0.5">
            {Array.from({ length: beads }).map((_, idx) => (
              <span
                key={idx}
                className="block w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full shadow-sm"
                style={{
                  background:
                    idx % 2 === 0
                      ? 'radial-gradient(circle at 35% 30%, #ffcf56, #d96b1f)'
                      : 'radial-gradient(circle at 35% 30%, #ffa83a, #c74719)',
                }}
              />
            ))}
            <span className="w-2.5 h-3 rounded-b-full bg-[#d9a441] shadow-sm mt-0.5" />
          </div>
        ))}
      </div>
      <div
        className="absolute top-0 right-3 sm:right-8 flex gap-2.5 pointer-events-none select-none z-10 animate-gentle-sway"
        style={{ animationDelay: '-2.2s' }}
        aria-hidden="true"
      >
        {[7, 4, 6].map((beads, col) => (
          <div key={col} className="flex flex-col items-center gap-0.5">
            {Array.from({ length: beads }).map((_, idx) => (
              <span
                key={idx}
                className="block w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full shadow-sm"
                style={{
                  background:
                    idx % 2 === 0
                      ? 'radial-gradient(circle at 35% 30%, #ffcf56, #d96b1f)'
                      : 'radial-gradient(circle at 35% 30%, #ffa83a, #c74719)',
                }}
              />
            ))}
            <span className="w-2.5 h-3 rounded-b-full bg-[#d9a441] shadow-sm mt-0.5" />
          </div>
        ))}
      </div>
    </>
  );
}

/**
 * Continuous four-sided connected royal antique gold double border with interlocking
 * corner lotus flourishes so every edge joins seamlessly into a unified frame.
 */
export function RoyalConnectedBorder({
  className = '',
  tone = 'gold',
  openBottom = false,
}: {
  className?: string;
  tone?: 'gold' | 'light';
  openBottom?: boolean;
}) {
  const strokePrimary = tone === 'gold' ? '#c58a2d' : '#f1d38d';
  const strokeInner = tone === 'gold' ? '#9e6618' : '#d7aa52';

  const CornerFlourish = ({ flipClass }: { flipClass: string }) => (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={`w-10 h-10 sm:w-14 sm:h-14 ${flipClass}`}
      aria-hidden="true"
    >
      <path
        d="M2 62 L2 14 Q2 2 14 2 L62 2"
        stroke={strokePrimary}
        strokeWidth="2.4"
      />
      <path
        d="M9 62 L9 19 Q9 9 19 9 L62 9"
        stroke={strokeInner}
        strokeWidth="1.2"
      />
      <circle cx="14" cy="14" r="4.2" fill={strokePrimary} />
      <circle cx="14" cy="14" r="1.8" fill="#fff5de" />
      <path
        d="M14 23 Q19 29 14 35 Q9 29 14 23 Z"
        fill={strokePrimary}
        opacity="0.88"
      />
      <path
        d="M23 14 Q29 19 35 14 Q29 9 23 14 Z"
        fill={strokePrimary}
        opacity="0.88"
      />
      <path
        d="M20 20 C26 20, 30 24, 30 30 C24 30, 20 26, 20 20 Z"
        stroke={strokeInner}
        strokeWidth="1.1"
        fill="rgba(235, 200, 126, 0.35)"
      />
    </svg>
  );

  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Continuous outer & inner hairline frame linking top, left & right (and optionally bottom) */}
      <div
        className="absolute inset-0"
        style={{
          borderTop: `2px solid ${strokePrimary}`,
          borderLeft: `2px solid ${strokePrimary}`,
          borderRight: `2px solid ${strokePrimary}`,
          borderBottom: openBottom ? 'none' : `2px solid ${strokePrimary}`,
          boxShadow: openBottom
            ? `inset 0 6px 0 -4px ${strokeInner}99, inset 6px 0 0 -4px ${strokeInner}99, inset -6px 0 0 -4px ${strokeInner}99`
            : `inset 0 0 0 5px transparent, inset 0 0 0 6px ${strokeInner}99, 0 0 24px rgba(201,146,61,0.28)`,
        }}
      />

      {/* Four seamless interlocking corner ornaments (bottom skipped when flowing into next page) */}
      <div className="absolute -top-[1px] -left-[1px]">
        <CornerFlourish flipClass="" />
      </div>
      <div className="absolute -top-[1px] -right-[1px]">
        <CornerFlourish flipClass="scale-x-[-1]" />
      </div>
      {!openBottom && (
        <>
          <div className="absolute -bottom-[1px] -left-[1px]">
            <CornerFlourish flipClass="scale-y-[-1]" />
          </div>
          <div className="absolute -bottom-[1px] -right-[1px]">
            <CornerFlourish flipClass="scale-x-[-1] scale-y-[-1]" />
          </div>
        </>
      )}

      {/* Subtle mid-edge diamond connectors joining every side */}
      <span
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 border border-[#8f5812]"
        style={{ backgroundColor: '#f3d48c' }}
      />
      {!openBottom && (
        <span
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2.5 h-2.5 rotate-45 border border-[#8f5812]"
          style={{ backgroundColor: '#f3d48c' }}
        />
      )}
      <span
        className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 border border-[#8f5812]"
        style={{ backgroundColor: '#f3d48c' }}
      />
      <span
        className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 border border-[#8f5812]"
        style={{ backgroundColor: '#f3d48c' }}
      />
    </div>
  );
}

/**
 * Repeating carved golden-sandstone palace pillar rail framing both left & right
 * sides seamlessly across connected invitation sections (like Pages 2 & 3).
 */
export function CarvedSandstonePillarRail({ side }: { side: 'left' | 'right' }) {
  const patternId = `royal-pillar-${side}`;
  return (
    <div
      className={`pointer-events-none select-none absolute top-0 bottom-0 ${
        side === 'left' ? 'left-0' : 'right-0'
      } w-6 sm:w-11 md:w-14 z-20 overflow-hidden`}
      aria-hidden="true"
    >
      {/* Sandstone column backing */}
      <div
        className={`w-full h-full relative ${
          side === 'left'
            ? 'bg-gradient-to-r from-[#d2984e] via-[#eac284] to-[#f4dab0] border-r-2 border-[#b97e32]'
            : 'bg-gradient-to-l from-[#d2984e] via-[#eac284] to-[#f4dab0] border-l-2 border-[#b97e32]'
        }`}
        style={{
          boxShadow:
            side === 'left'
              ? 'inset -3px 0 10px rgba(133, 78, 18, 0.25), 6px 0 22px rgba(102, 54, 16, 0.14)'
              : 'inset 3px 0 10px rgba(133, 78, 18, 0.25), -6px 0 22px rgba(102, 54, 16, 0.14)',
        }}
      >
        {/* Outer thin antique gold vertical molding line */}
        <div
          className={`absolute inset-y-0 w-[2px] bg-[#9c6218]/65 ${
            side === 'left' ? 'left-1 sm:left-1.5' : 'right-1 sm:right-1.5'
          }`}
        />
        {/* Inner thin gold molding line connecting flush to the parchment & peacock scene */}
        <div
          className={`absolute inset-y-0 w-[1.5px] bg-[#9e641c]/55 ${
            side === 'left' ? 'right-1 sm:right-1.5' : 'left-1 sm:left-1.5'
          }`}
        />
        {/* Repeating carved Mughal floral arch lattice SVG */}
        <svg className="w-full h-full opacity-75" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={patternId}
              width="48"
              height="96"
              patternUnits="userSpaceOnUse"
            >
              {/* Scalloped niche arch */}
              <path
                d="M8,96 L8,34 Q8,10 24,4 Q40,10 40,34 L40,96"
                fill="none"
                stroke="#9c6218"
                strokeWidth="1.5"
                opacity="0.72"
              />
              <path
                d="M14,96 L14,38 Q14,18 24,13 Q34,18 34,38 L34,96"
                fill="none"
                stroke="#b87b29"
                strokeWidth="1"
                opacity="0.65"
              />
              {/* Central lotus rosette */}
              <circle cx="24" cy="48" r="7" fill="none" stroke="#8e5612" strokeWidth="1.2" />
              <circle cx="24" cy="48" r="2.6" fill="#a86819" />
              <path
                d="M24,33 Q28,40 24,48 Q20,40 24,33 Z M24,63 Q28,56 24,48 Q20,56 24,63 Z M13,48 Q19,44 24,48 Q19,52 13,48 Z M35,48 Q29,44 24,48 Q29,52 35,48 Z"
                fill="rgba(168,104,25,0.22)"
                stroke="#965c14"
                strokeWidth="0.9"
              />
              {/* Stem & leaf diamond */}
              <path
                d="M24,68 L29,76 L24,84 L19,76 Z"
                fill="rgba(255,244,218,0.45)"
                stroke="#9c6218"
                strokeWidth="1.1"
              />
              <line x1="24" y1="84" x2="24" y2="96" stroke="#9c6218" strokeWidth="1" />
              <circle cx="24" cy="18" r="2" fill="#a86819" opacity="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>
    </div>
  );
}

/**
 * Grand one-point perspective royal ivory marble walkway sweeping forward from the
 * bottom of the Ram Mandir scene straight into Page 2's pointed Mughal arch, lined
 * with inlaid gold runners, scattered petals, and glowing brass diyas.
 */
export function RoyalCeremonyPathway() {
  return (
    <div
      className="relative z-10 w-full pointer-events-none select-none overflow-hidden -mb-1"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
        className="w-full h-36 sm:h-48 md:h-56 block"
      >
        <defs>
          {/* Marble carpet fading gently into the temple painting above and Page 2 blush below */}
          <linearGradient id="royalPathMarble" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5e6d2" stopOpacity="0.18" />
            <stop offset="22%" stopColor="#f9eddc" stopOpacity="0.82" />
            <stop offset="68%" stopColor="#f7e4d2" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#f5dfd4" stopOpacity="1" />
          </linearGradient>

          {/* Soft golden runner edges converging in perspective */}
          <linearGradient id="royalPathGoldEdge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c9923d" stopOpacity="0.2" />
            <stop offset="35%" stopColor="#c9923d" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#b97b28" stopOpacity="0.85" />
          </linearGradient>

          {/* Outer warm garden mist dissolving seamlessly beside the walkway */}
          <linearGradient id="royalPathSideMist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#edd3b4" stopOpacity="0" />
            <stop offset="55%" stopColor="#efd4b8" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#f1dac4" stopOpacity="0.98" />
          </linearGradient>

          <radialGradient id="diyaFlameGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff2b8" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#f7b445" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f7b445" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft misty garden bed framing the sides of the long pathway */}
        <rect x="0" y="0" width="1200" height="220" fill="url(#royalPathSideMist)" />

        {/* Central perspective marble walkway broadening gracefully toward the viewer */}
        <path
          d="M475,0 L725,0 L985,220 L215,220 Z"
          fill="url(#royalPathMarble)"
        />

        {/* Delicate converging marble floor tile joints reinforcing forward depth */}
        {[45, 86, 128, 174].map((y, idx) => {
          const t = y / 220;
          const xL = 475 - (475 - 215) * t;
          const xR = 725 + (985 - 725) * t;
          return (
            <line
              key={y}
              x1={xL}
              y1={y}
              x2={xR}
              y2={y}
              stroke="#d9b68a"
              strokeWidth={0.7 + idx * 0.25}
              opacity={0.22 + idx * 0.08}
            />
          );
        })}

        {/* Converging center perspective axis highlight */}
        <path
          d="M545,0 L655,0 L750,220 L450,220 Z"
          fill="rgba(255, 250, 240, 0.34)"
        />

        {/* Inlaid antique-gold outer carpet border runners */}
        <line x1="475" y1="0" x2="215" y2="220" stroke="url(#royalPathGoldEdge)" strokeWidth="4" />
        <line x1="725" y1="0" x2="985" y2="220" stroke="url(#royalPathGoldEdge)" strokeWidth="4" />

        {/* Inner delicate parallel gold runner trim */}
        <line x1="490" y1="0" x2="250" y2="220" stroke="url(#royalPathGoldEdge)" strokeWidth="1.6" />
        <line x1="710" y1="0" x2="950" y2="220" stroke="url(#royalPathGoldEdge)" strokeWidth="1.6" />

        {/* Perspective-scaled glowing brass diya oil lamps lining both edges of the pathway */}
        {[
          { y: 34, xOff: 44, scale: 0.55 },
          { y: 78, xOff: 56, scale: 0.72 },
          { y: 128, xOff: 72, scale: 0.9 },
          { y: 184, xOff: 92, scale: 1.1 },
        ].map(({ y, xOff, scale }) => {
          const t = y / 220;
          const xLeft = 475 - (475 - 215) * t - xOff * scale;
          const xRight = 725 + (985 - 725) * t + xOff * scale;
          return (
            <g key={`diya-${y}`}>
              {[xLeft, xRight].map((cx, sideIdx) => (
                <g key={sideIdx} transform={`translate(${cx} ${y}) scale(${scale})`}>
                  {/* Warm candle halo */}
                  <circle cx="0" cy="-8" r="22" fill="url(#diyaFlameGlow)" />
                  {/* Tiny brass dish */}
                  <ellipse cx="0" cy="4" rx="13" ry="5" fill="#9a601a" stroke="#f0c874" strokeWidth="1" />
                  <path d="M-12,3 Q0,11 12,3 Z" fill="#c98e32" />
                  {/* Gentle flame */}
                  <path d="M0,-14 Q5,-4 0,2 Q-5,-4 0,-14 Z" fill="#ffdf7a" />
                  <path d="M0,-9 Q2.5,-3 0,1 Q-2.5,-3 0,-9 Z" fill="#fff8dc" />
                </g>
              ))}
            </g>
          );
        })}

        {/* Scattered rose & marigold petals gently welcoming guests down the path */}
        {[
          [440, 26, '#e38228', 4], [755, 30, '#c84b44', 3.5],
          [410, 58, '#c84b44', 4.5], [790, 62, '#f0a63a', 4],
          [380, 96, '#f0a63a', 5], [828, 92, '#c84b44', 4.5],
          [340, 134, '#c84b44', 5.5], [860, 138, '#e38228', 5],
          [295, 174, '#f0a63a', 6], [910, 176, '#c84b44', 5.5],
          [462, 118, '#e8958a', 4], [730, 148, '#e8958a', 4.5],
          [502, 186, '#f2b14a', 4.5], [685, 194, '#c84b44', 4],
          [555, 68, '#e8958a', 3], [648, 86, '#f0a63a', 3.2],
        ].map(([cx, cy, color, r], i) => (
          <ellipse
            key={i}
            cx={Number(cx)}
            cy={Number(cy)}
            rx={Number(r)}
            ry={Number(r) * 0.55}
            transform={`rotate(${(i * 37) % 180} ${cx} ${cy})`}
            fill={String(color)}
            opacity="0.72"
          />
        ))}
      </svg>
    </div>
  );
}

/**
 * Exact tall pointed cusped Mughal/Rajasthani ogee archway modeled directly after the
 * reference screenshot: rises gracefully up into Page 1's open ivory walkway and flows
 * continuously downward as a double antique-gold vertical border around Page 2's blush card.
 */
export function MughalOgeeArchBridge({
  fill = '#f5dfd4',
  className = '',
}: {
  fill?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden leading-none pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1000 260"
        preserveAspectRatio="none"
        className="w-full h-40 sm:h-52 md:h-60 block"
      >
        <defs>
          <linearGradient id="mughalBlushCard" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f7e3d6" />
            <stop offset="100%" stopColor={fill} />
          </linearGradient>
          <linearGradient id="mughalOuterWash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f1dac4" stopOpacity="0" />
            <stop offset="48%" stopColor="#f0d7be" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#edd2b7" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Soft sandstone-cream side shoulders rising gently out of Page 1's bottom mist */}
        <rect x="0" y="0" width="1000" height="260" fill="url(#mughalOuterWash)" />

        {/* Subtle decorative outer sandstone scroll arcs left & right */}
        <g opacity="0.28" stroke="#c58c3c" fill="none" strokeWidth="1.4" vectorEffect="non-scaling-stroke">
          <path d="M22,260 Q22,190 78,190 Q112,190 112,260" vectorEffect="non-scaling-stroke" />
          <path d="M978,260 Q978,190 922,190 Q888,190 888,260" vectorEffect="non-scaling-stroke" />
          <circle cx="66" cy="232" r="14" vectorEffect="non-scaling-stroke" />
          <circle cx="934" cy="232" r="14" vectorEffect="non-scaling-stroke" />
        </g>

        {/* Outer cream band right between the outer & inner antique-gold arch rails */}
        <path
          d="M96,260
             L96,208
             C96,154 144,128 194,124
             C232,120 248,88 292,72
             C340,54 394,58 442,32
             C470,18 486,6 500,2
             C514,6 530,18 558,32
             C606,58 660,54 708,72
             C752,88 768,120 806,124
             C856,128 904,154 904,208
             L904,260 Z"
          fill="#f6e6d6"
        />

        {/* Inner grand pointed cusped Mughal arch blush-ivory letter paper interior */}
        <path
          d="M118,260
             L118,212
             C118,168 158,146 202,142
             C240,138 258,108 300,94
             C346,78 400,82 448,56
             C474,40 488,26 500,16
             C512,26 526,40 552,56
             C600,82 654,78 700,94
             C742,108 760,138 798,142
             C842,146 882,168 882,212
             L882,260 Z"
          fill="url(#mughalBlushCard)"
        />

        {/* Outer antique-gold border (3px non-scaling stroke exiting flush at x=96 / x=904) */}
        <path
          d="M96,260
             L96,208
             C96,154 144,128 194,124
             C232,120 248,88 292,72
             C340,54 394,58 442,32
             C470,18 486,6 500,2
             C514,6 530,18 558,32
             C606,58 660,54 708,72
             C752,88 768,120 806,124
             C856,128 904,154 904,208
             L904,260"
          fill="none"
          stroke="#c88f39"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="square"
        />

        {/* Inner antique-gold border (1.75px non-scaling stroke exiting flush at x=118 / x=882) */}
        <path
          d="M118,260
             L118,212
             C118,168 158,146 202,142
             C240,138 258,108 300,94
             C346,78 400,82 448,56
             C474,40 488,26 500,16
             C512,26 526,40 552,56
             C600,82 654,78 700,94
             C742,108 760,138 798,142
             C842,146 882,168 882,212
             L882,260"
          fill="none"
          stroke="#c58a2d"
          strokeWidth="1.75"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="square"
        />

        {/* Delicate golden lotus jewel right at the tall apex */}
        <circle cx="500" cy="10" r="3.5" fill="#e9c171" stroke="#8d5716" strokeWidth="0.9" />
      </svg>
    </div>
  );
}

/**
 * Aesthetic continuous floral vine & antique gold vertical border rail running
 * seamlessly down the left & right edges across every connected page.
 */
export function RoyalFloralSideBorder({ side }: { side: 'left' | 'right' }) {
  const patternId = `floral-vine-border-${side}`;
  return (
    <div
      className={`pointer-events-none select-none fixed top-0 bottom-0 ${
        side === 'left' ? 'left-0' : 'right-0'
      } w-7 sm:w-10 md:w-12 z-30 overflow-hidden`}
      aria-hidden="true"
    >
      {/* Delicate translucent warm-gold edge backdrop so flowers pop on both parchment & maroon */}
      <div
        className={`w-full h-full relative ${
          side === 'left'
            ? 'bg-gradient-to-r from-[#2e0e0a]/30 via-[#e8c688]/20 to-transparent border-r border-[#c58a2d]/55'
            : 'bg-gradient-to-l from-[#2e0e0a]/30 via-[#e8c688]/20 to-transparent border-l border-[#c58a2d]/55'
        }`}
      >
        {/* Outer fine gold hairline */}
        <div
          className={`absolute inset-y-0 w-[1.5px] bg-gradient-to-b from-[#d9a441]/75 via-[#f4d793]/90 to-[#c58a2d]/75 ${
            side === 'left' ? 'left-1' : 'right-1'
          }`}
        />

        {/* Repeating hand-crafted floral lotus, rosebud & emerald leaf vine SVG */}
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={patternId}
              width="44"
              height="168"
              patternUnits="userSpaceOnUse"
            >
              {/* Graceful curling golden vine stem */}
              <path
                d="M22,0 C11,28 33,56 22,84 C11,112 33,140 22,168"
                fill="none"
                stroke="#d6a14c"
                strokeWidth="1.6"
                opacity="0.88"
              />

              {/* Emerald leaves curving gently from the vine */}
              <path
                d="M19,22 C8,18 6,28 16,30 Z"
                fill="#4d7a55"
                stroke="#2c4e33"
                strokeWidth="0.6"
                opacity="0.9"
              />
              <path
                d="M25,58 C36,54 38,64 28,66 Z"
                fill="#56855c"
                stroke="#2c4e33"
                strokeWidth="0.6"
                opacity="0.9"
              />
              <path
                d="M19,106 C8,102 6,112 16,114 Z"
                fill="#4d7a55"
                stroke="#2c4e33"
                strokeWidth="0.6"
                opacity="0.9"
              />
              <path
                d="M25,142 C36,138 38,148 28,150 Z"
                fill="#56855c"
                stroke="#2c4e33"
                strokeWidth="0.6"
                opacity="0.9"
              />

              {/* Blooming Pink-Coral Royal Lotus Blossom */}
              <g transform="translate(22 42)">
                <path d="M0,-12 C4,-6 4,-2 0,2 C-4,-2 -4,-6 0,-12 Z" fill="#e06f72" stroke="#a33c42" strokeWidth="0.5" />
                <path d="M-9,-7 C-3,-6 -1,-2 0,2 C-5,2 -8,-2 -9,-7 Z" fill="#eb8b84" stroke="#a33c42" strokeWidth="0.5" />
                <path d="M9,-7 C3,-6 1,-2 0,2 C5,2 8,-2 9,-7 Z" fill="#eb8b84" stroke="#a33c42" strokeWidth="0.5" />
                <path d="M-11,1 C-6,-1 -3,1 0,3 C-4,6 -8,5 -11,1 Z" fill="#f3b0a6" stroke="#a33c42" strokeWidth="0.4" />
                <path d="M11,1 C6,-1 3,1 0,3 C4,6 8,5 11,1 Z" fill="#f3b0a6" stroke="#a33c42" strokeWidth="0.4" />
                <circle cx="0" cy="0.5" r="2.6" fill="#f4cf73" stroke="#9e6416" strokeWidth="0.5" />
              </g>

              {/* Marigold & Golden Rosebud */}
              <g transform="translate(22 126)">
                <circle cx="0" cy="0" r="8.5" fill="#e38c2d" stroke="#9a4f12" strokeWidth="0.5" opacity="0.95" />
                <circle cx="0" cy="0" r="5.8" fill="#f5b84b" />
                <circle cx="0" cy="0" r="2.9" fill="#ffd97d" />
                <circle cx="0" cy="0" r="1.2" fill="#9a4f12" />
              </g>

              {/* Delicate Ivory Jasmine Buds between flowers */}
              <circle cx="22" cy="84" r="3" fill="#fdf4e3" stroke="#c58a2d" strokeWidth="0.7" />
              <circle cx="15" cy="82" r="1.6" fill="#f8e1b6" opacity="0.85" />
              <circle cx="29" cy="86" r="1.6" fill="#f8e1b6" opacity="0.85" />
              <circle cx="22" cy="0" r="2.2" fill="#f4d48c" stroke="#9e6618" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill={`url(#${patternId})`}
            transform={side === 'right' ? 'scale(-1, 1) translate(-44, 0)' : undefined}
          />
        </svg>
      </div>
    </div>
  );
}




