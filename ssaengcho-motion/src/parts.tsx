import React from "react";
import { Lottie, LottieAnimationData } from "@remotion/lottie";
import { Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, GUMI, PRETENDARD } from "./theme";

// A LottieFiles character that springs up into place after `delay` frames.
export const Character: React.FC<{
  data: unknown;
  x: number; // centre x
  bottom: number; // y of the feet
  height: number;
  delay?: number;
  flip?: boolean;
  speed?: number;
}> = ({ data, x, bottom, height, delay = 0, flip, speed = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = data as LottieAnimationData;
  const width = (height * d.w) / d.h;
  const pop = spring({ frame: frame - delay, fps, config: { damping: 11, stiffness: 160 } });
  return (
    <div
      style={{
        position: "absolute",
        left: x - width / 2,
        top: bottom - height,
        width,
        height,
        transformOrigin: "50% 100%",
        transform: `translateY(${(1 - pop) * 260}px) scale(${flip ? -pop : pop}, ${pop})`,
        opacity: pop > 0.01 ? 1 : 0,
      }}
    >
      <Lottie animationData={d} loop playbackRate={speed} style={{ width: "100%", height: "100%" }} />
    </div>
  );
};

// A Streamline (Sketchvalley) illustration that pops in; (x, y) is its centre.
export const Illus: React.FC<{ src: string; x: number; y: number; size: number; delay?: number; flip?: boolean; seed: string }> = ({
  src,
  x,
  y,
  size,
  delay = 0,
  flip,
  seed,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 170 } });
  const boil = useBoil(seed, 1.2);
  const sway = Math.sin(frame / 9) * 1.2;
  return (
    <Img
      src={staticFile(src)}
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        transform: `${boil} rotate(${sway}deg) scale(${flip ? -p : p}, ${p})`,
        opacity: p > 0.01 ? 1 : 0,
      }}
    />
  );
};

// Hand-drawn "boil": a tiny jitter that changes every 3 frames.
const useBoil = (seed: string, amount = 1.6) => {
  const frame = useCurrentFrame();
  const s = `${seed}-${Math.floor(frame / 3)}`;
  return `translate(${(random(`bx${s}`) - 0.5) * amount * 2}px, ${(random(`by${s}`) - 0.5) * amount * 2}px) rotate(${(random(`br${s}`) - 0.5) * amount * 0.5}deg)`;
};

export const Headline: React.FC<{
  children: React.ReactNode;
  size: number;
  delay?: number;
  color?: string;
  seed: string;
  style?: React.CSSProperties;
}> = ({ children, size, delay = 0, color = COLORS.ink, seed, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 170 } });
  const boil = useBoil(seed);
  return (
    <div
      style={{
        fontFamily: GUMI,
        fontSize: size,
        lineHeight: 1.05,
        color,
        textAlign: "center",
        whiteSpace: "pre",
        transform: `${boil} translateY(${(1 - p) * 60}px) scale(${0.85 + 0.15 * p})`,
        opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Body: React.FC<{
  children: React.ReactNode;
  size: number;
  delay?: number;
  weight?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, size, delay = 0, weight = 600, color = COLORS.ink, style }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame - delay, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        fontFamily: PRETENDARD,
        fontWeight: weight,
        fontSize: size,
        letterSpacing: "-0.02em",
        color,
        textAlign: "center",
        opacity: t,
        transform: `translateY(${(1 - t) * 24}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Yellow pill label with an ink outline.
export const Chip: React.FC<{ label: string; delay: number; seed: string }> = ({ label, delay, seed }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 10, stiffness: 200 } });
  const boil = useBoil(seed, 1.2);
  return (
    <div
      style={{
        fontFamily: PRETENDARD,
        fontWeight: 800,
        fontSize: 40,
        letterSpacing: "-0.02em",
        color: COLORS.ink,
        background: COLORS.yellow,
        border: `5px solid ${COLORS.ink}`,
        borderRadius: 999,
        padding: "10px 34px",
        transform: `${boil} scale(${p})`,
        boxShadow: `6px 6px 0 ${COLORS.ink}`,
      }}
    >
      {label}
    </div>
  );
};
