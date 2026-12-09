/**
 * A wide drawing of Kentucky at dusk: rolling hills, plank horse fences along
 * two ridges, a few trees and a barn. Drawn rather than photographed, so it is
 * sharp at any width and nobody has to wonder whose farm it is. The front hill
 * is the colour passed as `into`, so the picture runs straight into the band
 * below it.
 */
const W = 1440;
const H = 420;

const far = (x: number) => 236 + 26 * Math.sin(x / 230 + 1) + 8 * Math.sin(x / 75);
const mid = (x: number) => 296 + 32 * Math.sin(x / 310 + 2.2) + 9 * Math.sin(x / 95 + 1);
const near = (x: number) => 366 + 20 * Math.sin(x / 260 + 4) + 5 * Math.sin(x / 60);
const front = (x: number) => 404 + 9 * Math.sin(x / 200 + 0.5);

function hill(fn: (x: number) => number) {
  let d = `M0,${H} L0,${fn(0).toFixed(1)}`;
  for (let x = 12; x <= W; x += 12) d += ` L${x},${fn(x).toFixed(1)}`;
  return `${d} L${W},${H} Z`;
}

/** A board fence that follows a ridge: posts, and `rails` boards between them. */
function Fence({
  ridge,
  from,
  to,
  gap,
  height,
  rails,
  stroke,
  opacity,
  color = "var(--cream)",
}: {
  ridge: (x: number) => number;
  from: number;
  to: number;
  gap: number;
  height: number;
  rails: number;
  stroke: number;
  opacity: number;
  color?: string;
}) {
  const posts: number[] = [];
  for (let x = from; x <= to; x += gap) posts.push(x);
  const railPaths = Array.from({ length: rails }, (_, i) => {
    const lift = (height * (i + 1)) / (rails + 0.6);
    return posts.map((x, n) => `${n ? "L" : "M"}${x},${(ridge(x) - lift).toFixed(1)}`).join(" ");
  });
  return (
    <g stroke={color} strokeLinecap="round" fill="none" opacity={opacity}>
      {railPaths.map((d) => (
        <path key={d} d={d} strokeWidth={stroke} />
      ))}
      {posts.map((x) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1={ridge(x) + 3}
          y2={ridge(x) - height}
          strokeWidth={stroke * 1.5}
        />
      ))}
    </g>
  );
}

function Tree({ x, ridge, r, fill }: { x: number; ridge: (x: number) => number; r: number; fill: string }) {
  const y = ridge(x);
  return (
    <g fill={fill}>
      <rect x={x - r * 0.09} y={y - r * 1.1} width={r * 0.18} height={r * 1.2} />
      <ellipse cx={x} cy={y - r * 1.5} rx={r} ry={r * 0.82} />
      <ellipse cx={x - r * 0.55} cy={y - r * 1.2} rx={r * 0.62} ry={r * 0.5} />
      <ellipse cx={x + r * 0.6} cy={y - r * 1.15} rx={r * 0.58} ry={r * 0.48} />
    </g>
  );
}

export default function FenceHills({
  into = "var(--ink)",
  className = "",
}: {
  into?: string;
  className?: string;
}) {
  const farFill = "oklch(33% 0.04 150)";
  const barnX = 1085;
  const barnY = far(barnX) - 2;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Rolling Kentucky hills at dusk, crossed by plank horse fences"
      className={`block w-full ${className}`}
    >
      <defs>
        <linearGradient id="fh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={into} />
          <stop offset="0.45" stopColor="oklch(27% 0.035 55)" />
          <stop offset="0.72" stopColor="oklch(52% 0.11 55)" />
          <stop offset="1" stopColor="oklch(74% 0.12 70)" />
        </linearGradient>
        <radialGradient id="fh-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="oklch(90% 0.11 85)" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="oklch(78% 0.14 70)" stopOpacity="0.5" />
          <stop offset="1" stopColor="oklch(70% 0.13 60)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={W} height="300" fill="url(#fh-sky)" />
      <circle cx="430" cy="232" r="170" fill="url(#fh-sun)" />
      <circle cx="430" cy="232" r="30" fill="oklch(93% 0.09 88)" />

      {/* Far ridge: trees, a barn, a distant fence line. */}
      <path d={hill(far)} fill={farFill} />
      <Tree x={170} ridge={far} r={24} fill={farFill} />
      <Tree x={236} ridge={far} r={17} fill={farFill} />
      <Tree x={742} ridge={far} r={26} fill={farFill} />
      <Tree x={1330} ridge={far} r={22} fill={farFill} />
      <g fill={farFill}>
        <path d={`M${barnX - 30},${barnY} v-26 l10,-12 l20,-8 l20,8 l10,12 v26 Z`} />
        <rect x={barnX + 34} y={barnY - 44} width="11" height="44" />
        <path d={`M${barnX + 34},${barnY - 44} q5.5,-9 11,0 Z`} />
      </g>
      <Fence ridge={far} from={300} to={690} gap={15} height={9} rails={3} stroke={0.9} opacity={0.4} />

      {/* Middle ridge: the main fence, running the whole way across. */}
      <path d={hill(mid)} fill="var(--bluegrass)" />
      <Tree x={985} ridge={mid} r={36} fill="oklch(31% 0.05 152)" />
      <Fence ridge={mid} from={-10} to={W + 10} gap={29} height={24} rails={4} stroke={1.9} opacity={0.88} />

      <path d={hill(near)} fill="oklch(26% 0.035 152)" />
      <path d={hill(front)} fill={into} />
    </svg>
  );
}

/**
 * The same country on a foggy morning, drawn tall so it can sit behind a whole
 * section: the top two thirds are pale mist (clean enough to set words on),
 * and the hills and black plank fences come up out of it along the bottom.
 */
const FH = 900;
const fog1 = (x: number) => 520 + 22 * Math.sin(x / 260 + 0.4) + 7 * Math.sin(x / 80);
const fog2 = (x: number) => 600 + 26 * Math.sin(x / 300 + 2.6) + 8 * Math.sin(x / 90 + 2);
const fog3 = (x: number) => 690 + 30 * Math.sin(x / 320 + 1.2) + 9 * Math.sin(x / 100);
const fog4 = (x: number) => 790 + 22 * Math.sin(x / 250 + 3.6) + 6 * Math.sin(x / 70);
const fog5 = (x: number) => 868 + 10 * Math.sin(x / 210 + 0.8);

function tallHill(fn: (x: number) => number) {
  let d = `M0,${FH} L0,${fn(0).toFixed(1)}`;
  for (let x = 12; x <= W; x += 12) d += ` L${x},${fn(x).toFixed(1)}`;
  return `${d} L${W},${FH} Z`;
}

export function FogHills({ className = "" }: { className?: string }) {
  const c1 = "oklch(86% 0.014 130)";
  const c2 = "oklch(79% 0.022 138)";
  const c3 = "oklch(66% 0.034 145)";
  const c4 = "oklch(50% 0.045 150)";
  const c5 = "oklch(36% 0.045 152)";
  const fence = "oklch(22% 0.02 60)";
  const barnX = 1010;
  const barnY = fog2(barnX) - 2;

  return (
    <svg
      viewBox={`0 0 ${W} ${FH}`}
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Kentucky hills and black plank horse fences in morning fog"
      className={className}
    >
      <defs>
        <linearGradient id="fog-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(94% 0.012 90)" />
          <stop offset="0.6" stopColor="oklch(92% 0.014 105)" />
          <stop offset="1" stopColor="oklch(89% 0.016 120)" />
        </linearGradient>
        <linearGradient id="fog-band" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(95% 0.01 100)" stopOpacity="0" />
          <stop offset="1" stopColor="oklch(95% 0.01 100)" stopOpacity="0.8" />
        </linearGradient>
        <radialGradient id="fog-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="oklch(98% 0.03 90)" stopOpacity="0.9" />
          <stop offset="1" stopColor="oklch(96% 0.02 90)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={W} height={FH} fill="url(#fog-sky)" />
      <circle cx="1010" cy="430" r="190" fill="url(#fog-sun)" />

      <path d={tallHill(fog1)} fill={c1} />
      <Tree x={250} ridge={fog1} r={22} fill={c1} />
      <Tree x={610} ridge={fog1} r={26} fill={c1} />
      <Tree x={1290} ridge={fog1} r={20} fill={c1} />
      <rect x="0" y="470" width={W} height="130" fill="url(#fog-band)" />

      <path d={tallHill(fog2)} fill={c2} />
      <Tree x={420} ridge={fog2} r={28} fill={c2} />
      <Tree x={480} ridge={fog2} r={19} fill={c2} />
      <g fill={c2}>
        <path d={`M${barnX - 30},${barnY} v-26 l10,-12 l20,-8 l20,8 l10,12 v26 Z`} />
        <rect x={barnX + 34} y={barnY - 44} width="11" height="44" />
        <path d={`M${barnX + 34},${barnY - 44} q5.5,-9 11,0 Z`} />
      </g>
      <Fence ridge={fog2} from={640} to={960} gap={15} height={9} rails={3} stroke={0.9} opacity={0.28} color={fence} />
      <rect x="0" y="560" width={W} height="130" fill="url(#fog-band)" />

      <path d={tallHill(fog3)} fill={c3} />
      <Tree x={1180} ridge={fog3} r={36} fill="oklch(58% 0.04 147)" />
      <Fence ridge={fog3} from={-10} to={W + 10} gap={29} height={24} rails={4} stroke={1.9} opacity={0.78} color={fence} />
      <rect x="0" y="668" width={W} height="122" fill="url(#fog-band)" opacity="0.75" />

      <path d={tallHill(fog4)} fill={c4} />
      <rect x="0" y="780" width={W} height="88" fill="url(#fog-band)" opacity="0.4" />
      <path d={tallHill(fog5)} fill={c5} />
    </svg>
  );
}
