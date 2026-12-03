const DRIPS_WIDE =
  "q-15 28 -30 0 q-15 18 -30 0 q-15 30 -30 0 q-15 16 -30 0 q-15 26 -30 0 q-15 20 -30 0 q-15 30 -30 0 q-15 18 -30 0";
const DRIPS_NARROW =
  "q-10 22 -20 0 q-10 14 -20 0 q-10 24 -20 0 q-10 12 -20 0 q-10 20 -20 0 q-10 16 -20 0 q-10 24 -20 0 q-10 14 -20 0";
const SPRINKLES = [
  [70, 282],
  [104, 296],
  [138, 280],
  [176, 298],
  [212, 284],
  [246, 296],
  [106, 204],
  [140, 214],
  [178, 202],
  [212, 212],
] as const;

export function Cake({ lit, blowing }: { lit: boolean; blowing: boolean }) {
  return (
    <svg
      viewBox="0 0 320 370"
      role="img"
      aria-label={
        lit ? "Birthday cake with one burning candle" : "Birthday cake with the candle blown out"
      }
      className="h-auto w-full max-w-sm drop-shadow-[0_24px_40px_color-mix(in_oklab,var(--primary)_28%,transparent)]"
    >
      {/* glow */}
      {lit && <circle cx="160" cy="52" r="46" className="flame-glow fill-flame/30 blur-md" />}

      {/* plate */}
      <ellipse
        cx="160"
        cy="332"
        rx="150"
        ry="16"
        className="fill-card stroke-border"
        strokeWidth="2"
      />

      {/* bottom tier */}
      <rect x="40" y="222" width="240" height="108" rx="18" className="fill-sponge" />
      <path
        d={`M40 244 V238 a16 16 0 0 1 16 -16 H264 a16 16 0 0 1 16 16 V244 ${DRIPS_WIDE} Z`}
        className="fill-frosting"
      />

      {/* top tier */}
      <rect x="80" y="142" width="160" height="92" rx="16" className="fill-sponge" />
      <path
        d={`M80 164 V158 a16 16 0 0 1 16 -16 H224 a16 16 0 0 1 16 16 V164 ${DRIPS_NARROW} Z`}
        className="fill-frosting"
      />

      {/* sprinkles */}
      {SPRINKLES.map(([x, y], i) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="3.5"
          className={i % 2 ? "fill-primary" : "fill-card"}
        />
      ))}

      {/* candle */}
      <rect x="152" y="82" width="16" height="62" rx="5" className="fill-candle" />
      <path
        d="M152 98 l16 -8 M152 114 l16 -8 M152 130 l16 -8"
        className="stroke-primary"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M160 82 V70" className="stroke-foreground" strokeWidth="2.5" strokeLinecap="round" />

      {lit ? (
        <g className={blowing ? "flame flame-blowing" : "flame"}>
          <path d="M160 22 C176 42 174 62 160 70 C146 62 144 42 160 22 Z" className="fill-flame" />
          <path
            d="M160 42 C168 52 166 64 160 68 C154 64 152 52 160 42 Z"
            className="fill-flame-core"
          />
        </g>
      ) : (
        <g className="fill-none stroke-muted-foreground/60" strokeWidth="3" strokeLinecap="round">
          <path className="smoke" d="M160 66 C150 54 170 46 160 34 C152 24 166 18 160 8" />
        </g>
      )}
    </svg>
  );
}
