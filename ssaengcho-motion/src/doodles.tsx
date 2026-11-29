import React from "react";
import { interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, GUMI } from "./theme";

const INK = COLORS.ink;
const Y = COLORS.yellow;
const SW = 5; // hand-drawn stroke width

// Jitter that steps every 3 frames, like a hand-drawn line boil.
export const useBoil = (seed: string, amount = 1.4) => {
  const frame = useCurrentFrame();
  const s = `${seed}-${Math.floor(frame / 3)}`;
  return `translate(${(random(`bx${s}`) - 0.5) * amount * 2}px, ${(random(`by${s}`) - 0.5) * amount * 2}px) rotate(${(random(`br${s}`) - 0.5) * amount * 0.6}deg)`;
};

const usePop = (delay: number, stiffness = 180) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping: 11, stiffness } });
};

const useDraw = (delay: number, dur = 12) => {
  const frame = useCurrentFrame();
  return interpolate(frame - delay, [0, dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

// Positioned SVG wrapper: (x, y) is the centre.
const Box: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  seed: string;
  style?: React.CSSProperties;
  transform?: string;
  children: React.ReactNode;
}> = ({ x, y, w, h, seed, style, transform = "", children }) => {
  const boil = useBoil(seed);
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ position: "absolute", left: x - w / 2, top: y - h / 2, overflow: "visible", transform: `${boil} ${transform}`, ...style }}
    >
      {children}
    </svg>
  );
};

// ── Coffee bean ──────────────────────────────────────────────
export const BeanShape: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <g>
    <ellipse cx={0} cy={0} rx={size * 0.42} ry={size * 0.58} fill={INK} stroke={INK} strokeWidth={SW * 0.6} />
    <path
      d={`M ${-size * 0.06} ${-size * 0.48} C ${size * 0.22} ${-size * 0.18}, ${-size * 0.22} ${size * 0.18}, ${size * 0.06} ${size * 0.48}`}
      stroke={COLORS.white}
      strokeWidth={size * 0.09}
      fill="none"
      strokeLinecap="round"
    />
  </g>
);

export const Bean: React.FC<{ x: number; y: number; size?: number; rot?: number; delay?: number; seed: string }> = ({
  x,
  y,
  size = 40,
  rot = 0,
  delay = 0,
  seed,
}) => {
  const p = usePop(delay, 220);
  const frame = useCurrentFrame();
  return (
    <Box x={x} y={y} w={size * 1.4} h={size * 1.4} seed={seed} transform={`rotate(${rot + frame * 0.6}deg) scale(${p})`}>
      <g transform={`translate(${size * 0.7} ${size * 0.7})`}>
        <BeanShape size={size} />
      </g>
    </Box>
  );
};

// Beans flying along an arc from (x1,y1) to (x2,y2), looping.
export const BeanArc: React.FC<{ x1: number; y1: number; x2: number; y2: number; lift: number; count: number; period: number; delay?: number }> = ({
  x1,
  y1,
  x2,
  y2,
  lift,
  count,
  period,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(count).fill(0).map((_, i) => {
        const local = frame - delay - (i * period) / count;
        if (local < 0) return null;
        const t = (local % period) / period;
        const x = x1 + (x2 - x1) * t;
        const y = y1 + (y2 - y1) * t - Math.sin(Math.PI * t) * lift;
        const s = interpolate(t, [0, 0.15, 0.85, 1], [0.3, 1, 1, 0.4]);
        return (
          <svg key={i} width={60} height={60} style={{ position: "absolute", left: x - 30, top: y - 30, overflow: "visible", transform: `rotate(${t * 540 + i * 40}deg) scale(${s})` }}>
            <g transform="translate(30 30)">
              <BeanShape size={34} />
            </g>
          </svg>
        );
      })}
    </>
  );
};

// ── Steam swirl that draws on and rises ─────────────────────
export const Steam: React.FC<{ x: number; y: number; h?: number; delay?: number; period?: number; seed: string }> = ({
  x,
  y,
  h = 160,
  delay = 0,
  period = 36,
  seed,
}) => {
  const frame = useCurrentFrame();
  const local = frame - delay;
  if (local < 0) return null;
  const t = (local % period) / period;
  const draw = interpolate(t, [0, 0.5], [0, 1], { extrapolateRight: "clamp" });
  const fade = interpolate(t, [0.6, 1], [1, 0], { extrapolateLeft: "clamp" });
  const w = h * 0.35;
  return (
    <Box x={x} y={y - t * 40} w={w} h={h} seed={seed} style={{ opacity: fade }}>
      <path
        d={`M ${w / 2} ${h} C ${w} ${h * 0.75}, 0 ${h * 0.55}, ${w / 2} ${h * 0.4} S ${w} ${h * 0.1}, ${w / 2} 0`}
        stroke={INK}
        strokeWidth={SW}
        fill="none"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - draw}
      />
    </Box>
  );
};

// ── Falling coffee drops ────────────────────────────────────
export const Drips: React.FC<{ x: number; y: number; fall: number; count?: number; period?: number; delay?: number }> = ({
  x,
  y,
  fall,
  count = 4,
  period = 24,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(count).fill(0).map((_, i) => {
        const local = frame - delay - (i * period) / count;
        if (local < 0) return null;
        const t = (local % period) / period;
        const yy = y + t * t * fall;
        return (
          <svg key={i} width={30} height={44} style={{ position: "absolute", left: x - 15, top: yy - 22, overflow: "visible" }}>
            <path d="M15 2 C 22 16, 28 24, 28 30 A 13 13 0 0 1 2 30 C 2 24, 8 16, 15 2 Z" fill={INK} />
            <ellipse cx={10} cy={30} rx={3} ry={5} fill={COLORS.white} />
          </svg>
        );
      })}
    </>
  );
};

// ── Sparkle (4-point star) ──────────────────────────────────
export const Sparkle: React.FC<{ x: number; y: number; size?: number; delay?: number; seed: string; fill?: string }> = ({
  x,
  y,
  size = 60,
  delay = 0,
  seed,
  fill = Y,
}) => {
  const frame = useCurrentFrame();
  const p = usePop(delay, 240);
  const twinkle = 0.85 + 0.15 * Math.sin((frame + random(seed) * 30) / 4);
  const r = size / 2;
  const k = r * 0.22;
  return (
    <Box x={x} y={y} w={size} h={size} seed={seed} transform={`scale(${p * twinkle}) rotate(${frame * 1.5}deg)`}>
      <path
        d={`M ${r} 0 Q ${r + k} ${r - k} ${size} ${r} Q ${r + k} ${r + k} ${r} ${size} Q ${r - k} ${r + k} 0 ${r} Q ${r - k} ${r - k} ${r} 0 Z`}
        fill={fill}
        stroke={INK}
        strokeWidth={SW * 0.8}
        strokeLinejoin="round"
      />
    </Box>
  );
};

// ── Yellow blob shadow under a character ───────────────────
export const Blob: React.FC<{ x: number; y: number; w: number; delay?: number; seed: string; fill?: string }> = ({ x, y, w, delay = 0, seed, fill = Y }) => {
  const p = usePop(delay, 160);
  return (
    <Box x={x} y={y} w={w} h={w * 0.22} seed={seed} transform={`scaleX(${p})`}>
      <ellipse cx={w / 2} cy={w * 0.11} rx={w / 2 - 4} ry={w * 0.11 - 4} fill={fill} stroke={INK} strokeWidth={SW} />
    </Box>
  );
};

// ── Hand-drawn line that draws on ───────────────────────────
export const DrawLine: React.FC<{ d: string; w: number; h: number; x: number; y: number; delay?: number; dur?: number; seed: string; width?: number; color?: string; dash?: string }> = ({
  d,
  w,
  h,
  x,
  y,
  delay = 0,
  dur = 12,
  seed,
  width = SW,
  color = INK,
}) => {
  const draw = useDraw(delay, dur);
  return (
    <Box x={x} y={y} w={w} h={h} seed={seed}>
      <path d={d} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
    </Box>
  );
};

// ── Speed lines (horizontal dashes streaming left) ──────────
export const SpeedLines: React.FC<{ x: number; y: number; delay?: number }> = ({ x, y, delay = 0 }) => {
  const frame = useCurrentFrame();
  const local = frame - delay;
  if (local < 0) return null;
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const t = ((local + i * 5) % 18) / 18;
        const len = 90 + i * 30;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - 60 - t * 160 - len,
              top: y - 120 + i * 70,
              width: len,
              height: SW + 1,
              borderRadius: 6,
              background: INK,
              opacity: interpolate(t, [0, 0.2, 0.8, 1], [0, 1, 1, 0]),
            }}
          />
        );
      })}
    </>
  );
};

// ── Puffy steam cloud ───────────────────────────────────────
export const Puff: React.FC<{ x: number; y: number; size?: number; delay?: number; period?: number; seed: string }> = ({
  x,
  y,
  size = 110,
  delay = 0,
  period = 40,
  seed,
}) => {
  const frame = useCurrentFrame();
  const local = frame - delay;
  if (local < 0) return null;
  const t = (local % period) / period;
  const s = interpolate(t, [0, 0.3, 1], [0.2, 1, 1.25]);
  const o = interpolate(t, [0, 0.1, 0.7, 1], [0, 1, 1, 0]);
  return (
    <Box x={x + t * 20} y={y - t * 120} w={size} h={size * 0.7} seed={seed} style={{ opacity: o }} transform={`scale(${s})`}>
      <path
        d={`M ${size * 0.2} ${size * 0.6} A ${size * 0.16} ${size * 0.16} 0 0 1 ${size * 0.22} ${size * 0.3} A ${size * 0.2} ${size * 0.2} 0 0 1 ${size * 0.6} ${size * 0.2} A ${size * 0.17} ${size * 0.17} 0 0 1 ${size * 0.85} ${size * 0.45} A ${size * 0.13} ${size * 0.13} 0 0 1 ${size * 0.78} ${size * 0.62} Z`}
        fill={COLORS.white}
        stroke={INK}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
    </Box>
  );
};

// ── Ice cube ────────────────────────────────────────────────
export const Ice: React.FC<{ x: number; y: number; size?: number; delay?: number; seed: string }> = ({ x, y, size = 80, delay = 0, seed }) => {
  const frame = useCurrentFrame();
  const p = usePop(delay, 200);
  const bob = Math.sin((frame + random(seed) * 40) / 7) * 10;
  return (
    <Box x={x} y={y + bob} w={size} h={size} seed={seed} transform={`scale(${p}) rotate(${-10 + random(`r${seed}`) * 20}deg)`}>
      <rect x={4} y={4} width={size - 8} height={size - 8} rx={size * 0.2} fill={COLORS.white} stroke={INK} strokeWidth={SW} />
      <path d={`M ${size * 0.28} ${size * 0.3} L ${size * 0.5} ${size * 0.22}`} stroke={INK} strokeWidth={SW * 0.8} strokeLinecap="round" />
      <path d={`M ${size * 0.26} ${size * 0.48} L ${size * 0.3} ${size * 0.42}`} stroke={INK} strokeWidth={SW * 0.8} strokeLinecap="round" />
    </Box>
  );
};

// ── Tag / speech bubble with text ──────────────────────────
export const Tag: React.FC<{ x: number; y: number; text: string; delay?: number; seed: string; rot?: number; size?: number }> = ({
  x,
  y,
  text,
  delay = 0,
  seed,
  rot = -6,
  size = 46,
}) => {
  const p = usePop(delay, 220);
  const boil = useBoil(seed, 1.2);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) ${boil} rotate(${rot}deg) scale(${p})`,
        fontFamily: GUMI,
        fontSize: size,
        color: INK,
        background: Y,
        border: `${SW}px solid ${INK}`,
        borderRadius: 999,
        padding: "4px 26px 8px",
        boxShadow: `5px 5px 0 ${INK}`,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

// Sound-effect word with little burst marks.
export const Sfx: React.FC<{ x: number; y: number; text: string; delay?: number; seed: string; rot?: number }> = ({ x, y, text, delay = 0, seed, rot = 8 }) => {
  const frame = useCurrentFrame();
  const p = usePop(delay, 260);
  const shake = Math.floor(frame / 2) % 2 === 0 ? 2 : -2;
  const boil = useBoil(seed, 1.2);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) ${boil} rotate(${rot}deg) translateX(${shake}px) scale(${p})` }}>
      <svg width={260} height={140} viewBox="0 0 260 140" style={{ position: "absolute", left: -40, top: -40, overflow: "visible" }}>
        <path d="M 10 30 L 30 45 M 6 70 L 30 70 M 14 108 L 32 94" stroke={INK} strokeWidth={SW} strokeLinecap="round" />
      </svg>
      <div style={{ fontFamily: GUMI, fontSize: 58, color: INK, whiteSpace: "nowrap", WebkitTextStroke: `0px` }}>{text}</div>
    </div>
  );
};

// ── Doodle clock with spinning hands ───────────────────────
export const Clock: React.FC<{ x: number; y: number; size?: number; delay?: number; seed: string; at7?: boolean; fill?: string }> = ({
  x,
  y,
  size = 150,
  delay = 0,
  seed,
  at7,
  fill = Y,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePop(delay, 200);
  const c = size / 2;
  // Either spin forever, or whizz round and snap to 7:00.
  const settle = spring({ frame: frame - delay - 4, fps, config: { damping: 9, stiffness: 120 } });
  const a1 = at7 ? 720 * (1 - settle) + 360 * settle : frame * 18;
  const a2 = at7 ? 60 * (1 - settle) + 210 * settle : frame * 1.5;
  const ring = at7 && settle > 0.95 ? Math.sin(frame * 2.2) * 4 * Math.max(0, 1 - (frame - delay - 20) / 25) : 0;
  return (
    <Box x={x} y={y} w={size} h={size} seed={seed} transform={`scale(${p}) rotate(${-8 + ring}deg)`}>
      <circle cx={c} cy={c} r={c - 6} fill={fill} stroke={INK} strokeWidth={SW} />
      {[0, 90, 180, 270].map((a) => (
        <line key={a} x1={c} y1={14} x2={c} y2={26} stroke={INK} strokeWidth={SW} strokeLinecap="round" transform={`rotate(${a} ${c} ${c})`} />
      ))}
      <line x1={c} y1={c} x2={c} y2={c * 0.4} stroke={INK} strokeWidth={SW} strokeLinecap="round" transform={`rotate(${a1} ${c} ${c})`} />
      <line x1={c} y1={c} x2={c} y2={c * 0.6} stroke={INK} strokeWidth={SW + 1} strokeLinecap="round" transform={`rotate(${a2} ${c} ${c})`} />
      <circle cx={c} cy={c} r={6} fill={INK} />
    </Box>
  );
};

// ── Hanging sign that swings on a nail (OPEN sign, price tag) ─────
const useSwing = (delay: number, amp = 14) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - delay);
  return amp * Math.exp(-t / 28) * Math.sin(t / 3.2) + Math.sin(frame / 14) * 2;
};

export const OpenSign: React.FC<{ x: number; top: number; drop?: number; text?: string; sub?: string; delay?: number; seed: string; fill?: string }> = ({
  x,
  top,
  drop = 150,
  text = "OPEN",
  sub = "7:00 AM",
  delay = 0,
  seed,
  fill = COLORS.white,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fall = spring({ frame: frame - delay, fps, config: { damping: 9, stiffness: 160 } });
  const swing = useSwing(delay + 6, 16);
  const boil = useBoil(seed, 1);
  const w = 300;
  const h = 170;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: top - (1 - fall) * 400, width: w, height: drop + h, transformOrigin: "50% 0%", transform: `${boil} rotate(${swing}deg)` }}>
      <svg width={w} height={drop + h} style={{ position: "absolute", overflow: "visible" }}>
        <circle cx={w / 2} cy={6} r={8} fill={INK} />
        <path d={`M ${w / 2} 6 L 40 ${drop + 8} M ${w / 2} 6 L ${w - 40} ${drop + 8}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
        <rect x={6} y={drop} width={w - 12} height={h - 10} rx={22} fill={fill} stroke={INK} strokeWidth={SW + 1} />
        <circle cx={40} cy={drop + 10} r={7} fill={INK} />
        <circle cx={w - 40} cy={drop + 10} r={7} fill={INK} />
      </svg>
      <div style={{ position: "absolute", left: 0, width: w, top: drop + 14, textAlign: "center", fontFamily: GUMI, fontSize: 76, lineHeight: 1, color: INK }}>{text}</div>
      <div style={{ position: "absolute", left: 0, width: w, top: drop + 98, textAlign: "center", fontFamily: GUMI, fontSize: 36, color: INK }}>{sub}</div>
    </div>
  );
};

export const PriceTag: React.FC<{ x: number; top: number; drop?: number; text?: string; delay?: number; seed: string }> = ({ x, top, drop = 110, text = "₩", delay = 0, seed }) => {
  const p = usePop(delay, 200);
  const swing = useSwing(delay + 4, 9);
  const boil = useBoil(seed, 1);
  const w = 200;
  const h = 250;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top, width: w, height: drop + h, transformOrigin: "50% 0%", transform: `${boil} rotate(${swing}deg) scale(${p})` }}>
      <svg width={w} height={drop + h} style={{ position: "absolute", overflow: "visible" }}>
        <path d={`M ${w / 2} 0 C ${w / 2 - 30} ${drop * 0.4}, ${w / 2 + 30} ${drop * 0.7}, ${w / 2} ${drop + 34}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path
          d={`M ${w / 2} ${drop} L ${w - 12} ${drop + 60} L ${w - 12} ${drop + h - 10} L 12 ${drop + h - 10} L 12 ${drop + 60} Z`}
          fill={Y}
          stroke={INK}
          strokeWidth={SW + 1}
          strokeLinejoin="round"
        />
        <circle cx={w / 2} cy={drop + 40} r={11} fill={COLORS.white} stroke={INK} strokeWidth={SW} />
      </svg>
      <div style={{ position: "absolute", left: 0, width: w, top: drop + 78, textAlign: "center", fontFamily: GUMI, fontSize: 120, lineHeight: 1, color: INK }}>{text}</div>
    </div>
  );
};

// Coins hopping in turn, flipping as they jump.
export const Coins: React.FC<{ x: number; y: number; count?: number; delay?: number; seed: string }> = ({ x, y, count = 3, delay = 0, seed }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(count).fill(0).map((_, i) => {
        const local = frame - delay - i * 5;
        const p = interpolate(local, [0, 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const t = Math.max(0, local) % 18;
        const hop = Math.sin((t / 18) * Math.PI) * 70;
        const flip = Math.cos((t / 18) * Math.PI * 2);
        const d = 92;
        return (
          <Box key={i} x={x + i * 112} y={y - hop} w={d} h={d} seed={`${seed}${i}`} style={{ opacity: p }} transform={`scale(${p}) scaleX(${0.35 + 0.65 * Math.abs(flip)})`}>
            <circle cx={d / 2} cy={d / 2} r={d / 2 - 4} fill={Y} stroke={INK} strokeWidth={SW} />
            <circle cx={d / 2} cy={d / 2} r={d / 2 - 16} fill="none" stroke={INK} strokeWidth={3} />
            <text x={d / 2} y={d / 2 + 15} textAnchor="middle" fontFamily={GUMI} fontSize={42} fill={INK}>₩</text>
          </Box>
        );
      })}
    </>
  );
};

// ── Rotating sunburst ───────────────────────────────────────
export const Sunburst: React.FC<{ x: number; y: number; r: number; rays?: number; delay?: number }> = ({ x, y, r, rays = 18, delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = usePop(delay, 120);
  return (
    <svg width={r * 2} height={r * 2} style={{ position: "absolute", left: x - r, top: y - r, transform: `rotate(${frame * 0.4}deg) scale(${p})` }}>
      {new Array(rays).fill(0).map((_, i) => {
        const a0 = (i / rays) * Math.PI * 2;
        const a1 = a0 + Math.PI / rays;
        return (
          <path
            key={i}
            d={`M ${r} ${r} L ${r + Math.cos(a0) * r} ${r + Math.sin(a0) * r} L ${r + Math.cos(a1) * r} ${r + Math.sin(a1) * r} Z`}
            fill={Y}
          />
        );
      })}
    </svg>
  );
};
