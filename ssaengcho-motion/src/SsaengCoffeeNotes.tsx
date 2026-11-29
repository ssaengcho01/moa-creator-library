// Version without people: LottieFiles coffee characters lead every scene, and
// Streamline sticky notes / washi tapes carry the copy like speech bubbles.
import React from "react";
import { AbsoluteFill, Img, interpolate, Series, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, GUMI, PRETENDARD } from "./theme";
import { Grain } from "./Grain";
import { Body, Character, Headline } from "./parts";
import { Bean, Blob, Clock, DrawLine, Ice, OpenSign, Puff, Sfx, Sparkle, SpeedLines, Steam, Sunburst, Tag, useBoil } from "./doodles";
import { Hi, Kr, SceneDrip, SceneGrind } from "./SsaengCoffee";
import { Soundtrack } from "./Soundtrack";

import coffeePot from "./lottie/coffeePot.json";
import mokaPot from "./lottie/mokaPot.json";
import flask from "./lottie/flask.json";
import takeoutCup from "./lottie/takeoutCup.json";
import cup from "./lottie/cup.json";
import milkBox from "./lottie/milkBox.json";
import grinder from "./lottie/grinder.json";

export const NOTE_SCENES = [45, 50, 50, 55, 50, 110];
export const NOTE_TOTAL = NOTE_SCENES.reduce((a, b) => a + b, 0); // 360 frames = 12s

const Y = COLORS.yellow;
const INK = COLORS.ink;

// A Streamline sticky note (or tape) that slaps on with a little overshoot; children sit on top of it.
const Note: React.FC<{
  src: string;
  x: number;
  y: number;
  size: number;
  rot?: number;
  delay?: number;
  seed: string;
  children?: React.ReactNode;
  pad?: number;
  box?: [number, number, number, number]; // text area as fractions: top, right, bottom, left
}> = ({ src, x, y, size, rot = 0, delay = 0, seed, children, pad = 0.2, box }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 10, stiffness: 220 } });
  const boil = useBoil(seed, 1);
  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        transform: `${boil} rotate(${rot + (1 - p) * 12}deg) scale(${p})`,
        opacity: p > 0.01 ? 1 : 0,
      }}
    >
      <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {children ? (
        <div
          style={{
            position: "absolute",
            inset: box ? box.map((f) => `${f * size}px`).join(" ") : size * pad,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            color: INK,
          }}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
};

const Hand: React.FC<{ size: number; children: React.ReactNode }> = ({ size, children }) => (
  <div style={{ fontFamily: GUMI, fontSize: size, lineHeight: 1.05, whiteSpace: "pre" }}>{children}</div>
);
const Small: React.FC<{ size?: number; children: React.ReactNode }> = ({ size = 34, children }) => (
  <div style={{ fontFamily: PRETENDARD, fontWeight: 700, fontSize: size, letterSpacing: "-0.02em" }}>{children}</div>
);

// 1. YELLOW. The coffee pot wakes up and leaves a note: "Coffee first."
const SceneWake: React.FC = () => (
  <AbsoluteFill style={{ background: Y }}>
    <Blob x={560} y={970} w={520} delay={0} seed="w0" fill={COLORS.white} />
    <Character data={coffeePot} x={560} bottom={985} height={760} delay={0} />
    <Clock x={190} y={230} size={190} delay={4} seed="w1" at7 fill={COLORS.white} />
    <Sfx x={360} y={110} text="따르릉" delay={4} seed="w2" rot={8} />
    <OpenSign x={985} top={0} drop={36} delay={12} seed="wo" />
    <Note src="streamline/note-stack.svg" x={1360} y={540} size={680} rot={4} delay={8} seed="w3" box={[0.17, 0.27, 0.33, 0.11]}>
      <Small size={36}>SSAENG COFFEE</Small>
      <Hand size={110}>{"Open\nat 7"}</Hand>
      <Small size={34}>아침 7시부터 문 열어요</Small>
    </Note>
    <Note src="streamline/tape-star.svg" x={1340} y={230} size={300} rot={-4} delay={14} seed="w4" />
    <Sparkle x={930} y={330} size={60} delay={18} seed="w5" fill={COLORS.white} />
  </AbsoluteFill>
);

// 4. YELLOW. Moka pot vs cold-brew flask, the question pinned between them.
const SceneVersus: React.FC = () => (
  <AbsoluteFill style={{ background: Y }}>
    <Blob x={470} y={975} w={480} delay={2} seed="v0" fill={COLORS.white} />
    <Blob x={1450} y={975} w={500} delay={4} seed="v1" fill={COLORS.white} />
    <Character data={mokaPot} x={470} bottom={990} height={700} delay={2} />
    <Character data={flask} x={1450} bottom={990} height={700} delay={6} />
    <Note src="streamline/note-cloud.svg" x={960} y={330} size={520} rot={-3} delay={10} seed="v2" pad={0.22}>
      <Hand size={92}>{"HOT\nor ICE?"}</Hand>
    </Note>
    <Note src="streamline/tape-dot.svg" x={960} y={110} size={240} rot={5} delay={16} seed="v3" />
    <Body size={46} weight={800} delay={18} style={{ position: "absolute", left: 660, width: 600, top: 600 }}>
      <span style={{ background: COLORS.white, padding: "2px 14px", borderRadius: 8 }}>뭘 골라도 부담 없이</span>
    </Body>
    <Puff x={430} y={250} delay={12} seed="v4" />
    <Puff x={560} y={220} size={90} delay={22} seed="v5" />
    <Tag x={230} y={380} text="HOT" delay={14} seed="v6" rot={-8} />
    <Ice x={1250} y={780} size={86} delay={14} seed="v7" />
    <Ice x={1680} y={430} size={74} delay={18} seed="v8" />
    <Ice x={1730} y={640} size={90} delay={22} seed="v9" />
    <Tag x={1740} y={210} text="ICE" delay={18} seed="v10" rot={7} />
  </AbsoluteFill>
);

// 5. WHITE. The take-out cup runs to tick the last item on the morning to-do list.
const SceneRun: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 46], [280, 900], { extrapolateRight: "clamp" });
  const tick = interpolate(frame, [30, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ground = 980;
  return (
    <AbsoluteFill>
      <Headline size={140} delay={2} seed="r1" style={{ position: "absolute", left: 80, width: 860, top: 50, textAlign: "left" }}>
        {"Grab & Go"}
      </Headline>
      <Kr delay={8} top={235} left={80} width={860}>
        <span style={{ display: "block", textAlign: "left" }}>
          출근 전 <Hi>7시</Hi>, 들러서 바로 픽업
        </span>
      </Kr>
      <Clock x={1120} y={170} size={150} delay={6} seed="rc" at7 />
      <DrawLine x={680} y={ground + 4} w={1300} h={30} d="M 0 15 C 250 8, 500 22, 750 14 S 1100 8, 1300 16" delay={0} dur={12} seed="rg" />
      <Blob x={x} y={ground} w={330} seed="rb" />
      <SpeedLines x={x - 170} y={760} delay={4} />
      <Character data={takeoutCup} x={x} bottom={ground + 10} height={680} delay={0} speed={1.3} />
      <Sfx x={x - 330} y={470} text="휙—" delay={10} seed="rs" rot={-6} />
      <Note src="streamline/note-flip.svg" x={1540} y={600} size={600} rot={5} delay={6} seed="rn" pad={0.2}>
        <Hand size={64}>TO DO</Hand>
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
          {["알람 끄기", "출근 준비", "7시 커피 픽업"].map((t, i) => {
            const done = i < 2 || tick > 0.5;
            return (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 34, height: 34, border: `4px solid ${INK}`, borderRadius: 6, background: i === 2 ? (tick > 0.5 ? Y : COLORS.white) : Y, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: GUMI, fontSize: 30 }}>
                  {done ? "✓" : ""}
                </div>
                <Small size={38}>
                  <span style={{ textDecoration: i < 2 ? "line-through" : "none" }}>{t}</span>
                </Small>
              </div>
            );
          })}
        </div>
      </Note>
      <Note src="streamline/tape-yellow.svg" x={1585} y={352} size={250} rot={8} delay={12} seed="rt" />
    </AbsoluteFill>
  );
};

// 6. WHITE. Finale: the cup is the star, friends cheer, the cup says the line on a sticky note.
const SceneStar: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [8, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Sunburst x={960} y={940} r={560} delay={0} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 50 }}>
        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              left: -30,
              right: -30,
              top: "50%",
              height: "44%",
              background: Y,
              transformOrigin: "0% 50%",
              transform: `scaleX(${sweep}) rotate(-1.2deg)`,
              borderRadius: 16,
            }}
          />
          <Headline size={180} delay={2} seed="s1" style={{ position: "relative" }}>
            SSAENG COFFEE
          </Headline>
        </div>
        <Body size={48} weight={700} delay={12} style={{ marginTop: 6 }}>
          아침 <Hi>7시</Hi>, 가볍게 즐기는 한 잔
        </Body>
      </AbsoluteFill>
      <Blob x={340} y={1040} w={330} delay={10} seed="sb1" />
      <Blob x={1580} y={1040} w={330} delay={14} seed="sb2" />
      <Character data={milkBox} x={340} bottom={1052} height={450} delay={10} />
      <Character data={cup} x={960} bottom={1070} height={620} delay={2} />
      <Character data={grinder} x={1580} bottom={1052} height={450} delay={14} flip />
      <Note src="streamline/note-bubble-yellow.svg" x={1290} y={520} size={300} rot={6} delay={18} seed="s2" pad={0.2}>
        <Hand size={46}>{"Good\nmorning!"}</Hand>
      </Note>
      <Tag x={1650} y={300} text="OPEN 7:00" delay={16} seed="s8" rot={6} size={44} />
      <Steam x={930} y={430} h={110} delay={10} seed="s3" />
      <Steam x={990} y={420} h={130} delay={18} seed="s4" />
      <Sparkle x={640} y={560} size={60} delay={16} seed="s5" />
      <Bean x={620} y={1030} size={38} rot={30} delay={20} seed="s6" />
      <Bean x={1300} y={1035} size={40} rot={-20} delay={24} seed="s7" />
      <div style={{ position: "absolute", right: 40, bottom: 20, fontFamily: PRETENDARD, fontWeight: 600, fontSize: 18, color: "#8a8a8a" }}>
        Notes & tapes: Streamline · Characters: LottieFiles
      </div>
    </AbsoluteFill>
  );
};

export const SsaengCoffeeNotes: React.FC = () => (
  <AbsoluteFill style={{ background: COLORS.white, fontFamily: PRETENDARD }}>
    <Series>
      {[SceneWake, SceneGrind, SceneDrip, SceneVersus, SceneRun, SceneStar].map((S, i) => (
        <Series.Sequence key={i} durationInFrames={NOTE_SCENES[i]}>
          <S />
        </Series.Sequence>
      ))}
    </Series>
    <Grain />
    <Soundtrack />
  </AbsoluteFill>
);
