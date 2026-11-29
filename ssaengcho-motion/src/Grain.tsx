import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";

// Film grain that re-seeds every 2 frames, plus drifting white (and a few dark) specks.
export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const step = Math.floor(frame / 2);

  const specks = new Array(90).fill(0).map((_, i) => {
    const s = `${step}-${i}`;
    const dark = i % 7 === 0;
    return {
      x: random(`x${s}`) * width,
      y: random(`y${s}`) * height,
      r: 1.2 + random(`r${s}`) * (dark ? 2 : 3.2),
      o: 0.45 + random(`o${s}`) * 0.55,
      dark,
    };
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} style={{ position: "absolute", mixBlendMode: "multiply", opacity: 0.45 }}>
        <filter id={`grain-${step}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={step % 97} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope={1.6} intercept={-0.25} />
            <feFuncG type="linear" slope={1.6} intercept={-0.25} />
            <feFuncB type="linear" slope={1.6} intercept={-0.25} />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${step})`} />
      </svg>
      <svg width={width} height={height} style={{ position: "absolute", mixBlendMode: "screen", opacity: 0.3 }}>
        <filter id={`grain-light-${step}`}>
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves={1} seed={(step * 7) % 89} />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3 0 0 0 -1.9" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-light-${step})`} />
      </svg>
      <svg width={width} height={height} style={{ position: "absolute" }}>
        {specks.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={p.dark ? "#141414" : "#FFFFFF"} opacity={p.o} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
