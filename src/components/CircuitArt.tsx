import { useMemo } from 'react';

/** Small deterministic random generator so the artwork is identical on every render. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 600;
const H = 450;
const GRID = 25;

interface Trace {
  d: string;
  end: [number, number];
  bright: boolean;
}

function buildTraces(): Trace[] {
  const rand = mulberry32(2025);
  const traces: Trace[] = [];
  for (let n = 0; n < 46; n++) {
    let x = Math.round((rand() * W) / GRID) * GRID;
    let y = Math.round((rand() * H) / GRID) * GRID;
    let d = `M${x} ${y}`;
    let horizontal = rand() > 0.5;
    const segments = 2 + Math.floor(rand() * 3);
    for (let s = 0; s < segments; s++) {
      const len = (2 + Math.floor(rand() * 6)) * GRID * (rand() > 0.5 ? 1 : -1);
      if (horizontal) x = Math.min(W, Math.max(0, x + len));
      else y = Math.min(H, Math.max(0, y + len));
      d += ` L${x} ${y}`;
      horizontal = !horizontal;
    }
    traces.push({ d, end: [x, y], bright: rand() > 0.7 });
  }
  return traces;
}

const chips = [
  { x: 360, y: 40, w: 120, h: 90 },
  { x: 40, y: 300, w: 110, h: 100 },
  { x: 440, y: 300, w: 120, h: 90 },
];

const leds: [number, number, string][] = [
  [90, 70, '#ff8a3d'],
  [510, 190, '#ff3b3b'],
  [300, 410, '#ff8a3d'],
  [540, 60, '#ff3b3b'],
  [30, 220, '#ff3b3b'],
  [200, 30, '#ff8a3d'],
];

interface CircuitArtProps {
  className?: string;
}

/** Original artwork: a glowing red circuit board with chunky metallic "AI" lettering. */
function CircuitArt({ className }: CircuitArtProps) {
  const traces = useMemo(buildTraces, []);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label="Illustration of a red circuit board with the letters AI"
    >
      <defs>
        <radialGradient id="ca-bg" cx="55%" cy="45%" r="75%">
          <stop offset="0%" stopColor="#4a0709" />
          <stop offset="60%" stopColor="#1c0407" />
          <stop offset="100%" stopColor="#0b0b0e" />
        </radialGradient>
        <linearGradient id="ca-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d4d4da" />
          <stop offset="45%" stopColor="#8a8a93" />
          <stop offset="100%" stopColor="#3a3a42" />
        </linearGradient>
        <linearGradient id="ca-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff4fa3" />
          <stop offset="100%" stopColor="#e50914" />
        </linearGradient>
        <pattern id="ca-fins" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#241012" />
          <path d="M0 0H6M0 0V6" stroke="#7a3a3f" strokeWidth="1" />
        </pattern>
        <filter id="ca-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="ca-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* Board */}
      <rect width={W} height={H} fill="url(#ca-bg)" />

      {/* Traces and pads */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {traces.map((t, i) => (
          <g key={i}>
            <path d={t.d} stroke="#e50914" strokeOpacity={t.bright ? 0.75 : 0.32} strokeWidth={t.bright ? 2 : 1.3} />
            <circle cx={t.end[0]} cy={t.end[1]} r={t.bright ? 4 : 3} fill="#0b0b0e" stroke="#ff4a4a" strokeOpacity={0.8} strokeWidth="1.4" />
          </g>
        ))}
      </g>

      {/* Chips with heat-sink fins */}
      {chips.map((c, i) => (
        <g key={i}>
          <rect x={c.x - 6} y={c.y - 6} width={c.w + 12} height={c.h + 12} rx="6" fill="#120709" stroke="#e50914" strokeOpacity="0.5" />
          <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="3" fill="url(#ca-fins)" opacity="0.9" />
          {Array.from({ length: 6 }, (_, k) => (
            <rect key={k} x={c.x - 12} y={c.y + 8 + k * 14} width="8" height="5" fill="#b07a4a" opacity="0.8" />
          ))}
          {Array.from({ length: 6 }, (_, k) => (
            <rect key={k} x={c.x + c.w + 4} y={c.y + 8 + k * 14} width="8" height="5" fill="#b07a4a" opacity="0.8" />
          ))}
        </g>
      ))}

      {/* Glowing LEDs */}
      {leds.map(([x, y, color], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill={color} opacity="0.7" filter="url(#ca-glow)" />
          <circle cx={x} cy={y} r="3" fill={color} />
        </g>
      ))}

      {/* Red light bloom behind the lettering */}
      <ellipse cx="300" cy="235" rx="220" ry="120" fill="#e50914" opacity="0.35" filter="url(#ca-soft)" />

      {/* "AI": extruded metallic lettering */}
      <g transform="translate(300 235) rotate(-7) skewX(-6)" textAnchor="middle">
        {Array.from({ length: 14 }, (_, k) => (
          <text
            key={k}
            x={k * 1.1}
            y={118 + k * 1.3}
            fontFamily="Outfit, Inter, sans-serif"
            fontWeight={700}
            fontSize="270"
            fill="#2a1316"
            letterSpacing="-6"
          >
            AI
          </text>
        ))}
        <text
          x="0"
          y="118"
          fontFamily="Outfit, Inter, sans-serif"
          fontWeight={700}
          fontSize="270"
          fill="url(#ca-metal)"
          stroke="url(#ca-rim)"
          strokeWidth="3"
          letterSpacing="-6"
        >
          AI
        </text>
      </g>

      {/* Vignette */}
      <rect width={W} height={H} fill="url(#ca-bg)" opacity="0" />
    </svg>
  );
}

export default CircuitArt;
