import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { COLORS, PRETENDARD } from "./theme";
import { Grain } from "./Grain";
import { dissolve } from "./dissolve";
import { Body, Character, Chip, Headline } from "./parts";

import grinder from "./lottie/grinder.json";
import beanBag from "./lottie/beanBag.json";
import kettle from "./lottie/kettle.json";
import mokaPot from "./lottie/mokaPot.json";
import coffeePot from "./lottie/coffeePot.json";
import takeoutCup from "./lottie/takeoutCup.json";
import milkBox from "./lottie/milkBox.json";
import flask from "./lottie/flask.json";
import cup from "./lottie/cup.json";

export const SCENES = { a: 84, b: 90, c: 72, d: 102 };
export const TRANSITION = 16;
export const TOTAL = SCENES.a + SCENES.b + SCENES.c + SCENES.d - 3 * TRANSITION; // 300 = 10s

// 1. Beans being ground. "잠 깨는 소리, 쌩—"
const SceneGrind: React.FC = () => (
  <AbsoluteFill style={{ background: COLORS.black }}>
    <Character data={grinder} x={330} bottom={1010} height={720} delay={4} />
    <Character data={beanBag} x={1590} bottom={1010} height={700} delay={10} />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 28 }}>
      <Headline size={120} delay={14} seed="a1" color={COLORS.white}>잠 깨는 소리,</Headline>
      <Headline size={230} delay={24} seed="a2" color={COLORS.yellow}>쌩—</Headline>
      <Body size={44} delay={38} color={COLORS.white}>갓 볶은 원두를 매일 직접 갈아요</Body>
    </AbsoluteFill>
  </AbsoluteFill>
);

// 2. Brewing trio on paper with a yellow sun behind them.
const SceneBrew: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sun = spring({ frame, fps, config: { damping: 14, stiffness: 90 } });
  return (
    <AbsoluteFill style={{ background: COLORS.paper }}>
      <div
        style={{
          position: "absolute",
          left: 960 - 470,
          top: 600 - 470,
          width: 940,
          height: 940,
          borderRadius: "50%",
          background: COLORS.yellow,
          border: `6px solid ${COLORS.ink}`,
          transform: `scale(${sun}) rotate(${frame * 0.2}deg)`,
        }}
      />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 70 }}>
        <Headline size={110} delay={6} seed="b1">정성껏 내린 한 잔</Headline>
      </AbsoluteFill>
      <Character data={kettle} x={520} bottom={900} height={560} delay={10} />
      <Character data={mokaPot} x={960} bottom={900} height={600} delay={16} />
      <Character data={coffeePot} x={1400} bottom={900} height={560} delay={22} />
      <div style={{ position: "absolute", top: 930, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 210 }}>
        <Chip label="핸드드립" delay={30} seed="c1" />
        <Chip label="모카포트" delay={36} seed="c2" />
        <Chip label="브루잉" delay={42} seed="c3" />
      </div>
    </AbsoluteFill>
  );
};

// 3. Take-out cup strolls across the yellow screen.
const SceneTakeout: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 72], [260, 1180]);
  return (
    <AbsoluteFill style={{ background: COLORS.black }}>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 110, gap: 18 }}>
        <Headline size={120} delay={4} seed="d1" color={COLORS.white}>바쁜 아침엔</Headline>
        <Headline size={120} delay={12} seed="d2" color={COLORS.white}>
          테이크아웃도 <span style={{ color: COLORS.yellow }}>쌩—</span>
        </Headline>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${x - 960}px)` }}>
        <Character data={takeoutCup} x={960} bottom={1040} height={600} delay={0} speed={1.2} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1036,
          height: 6,
          background: COLORS.yellow,
        }}
      />
    </AbsoluteFill>
  );
};

// 4. Finale: brand name with a yellow highlighter sweep and the gang below.
const SceneBrand: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [14, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: COLORS.paper }}>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 96 }}>
        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              left: -30,
              right: -30,
              top: "48%",
              height: "46%",
              background: COLORS.yellow,
              transformOrigin: "0% 50%",
              transform: `scaleX(${sweep}) rotate(-1.2deg)`,
              borderRadius: 14,
            }}
          />
          <Headline size={200} delay={4} seed="e1" style={{ position: "relative" }}>
            SSAENG COFFEE
          </Headline>
        </div>
        <Body size={50} delay={26} weight={700} style={{ marginTop: 16 }}>
          오늘의 첫 잔, 쌩커피에서
        </Body>
      </AbsoluteFill>
      <Character data={milkBox} x={330} bottom={1060} height={500} delay={30} />
      <Character data={flask} x={730} bottom={1060} height={500} delay={36} />
      <Character data={cup} x={1190} bottom={1060} height={500} delay={42} />
      <Character data={grinder} x={1600} bottom={1060} height={500} delay={48} flip />
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 60,
          fontFamily: PRETENDARD,
          fontWeight: 800,
          fontSize: 30,
          color: COLORS.ink,
          border: `4px solid ${COLORS.ink}`,
          borderRadius: 999,
          padding: "6px 22px",
          background: COLORS.yellow,
          opacity: interpolate(frame, [50, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          transform: `rotate(6deg)`,
        }}
      >
        NOW OPEN
      </div>
    </AbsoluteFill>
  );
};

export const SsaengCoffee: React.FC = () => {
  const t = linearTiming({ durationInFrames: TRANSITION });
  return (
    <AbsoluteFill style={{ background: COLORS.paper }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENES.a}>
          <SceneGrind />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={dissolve()} timing={t} />
        <TransitionSeries.Sequence durationInFrames={SCENES.b}>
          <SceneBrew />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={dissolve()} timing={t} />
        <TransitionSeries.Sequence durationInFrames={SCENES.c}>
          <SceneTakeout />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={dissolve()} timing={t} />
        <TransitionSeries.Sequence durationInFrames={SCENES.d}>
          <SceneBrand />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <Grain />
    </AbsoluteFill>
  );
};
