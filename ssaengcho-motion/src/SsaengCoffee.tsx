import React from "react";
import { AbsoluteFill, interpolate, Series, useCurrentFrame } from "remotion";
import { COLORS, PRETENDARD } from "./theme";
import { Grain } from "./Grain";
import { Body, Character, Headline, Illus } from "./parts";
import { Bean, BeanArc, Blob, Coins, DrawLine, Drips, Ice, PriceTag, Puff, Sfx, Sparkle, SpeedLines, Steam, Sunburst, Tag, useBoil } from "./doodles";

import grinder from "./lottie/grinder.json";
import beanBag from "./lottie/beanBag.json";
import kettle from "./lottie/kettle.json";
import mokaPot from "./lottie/mokaPot.json";
import takeoutCup from "./lottie/takeoutCup.json";
import flask from "./lottie/flask.json";
import cup from "./lottie/cup.json";

export const SCENES = [45, 50, 50, 55, 50, 50];
export const TOTAL = SCENES.reduce((a, b) => a + b, 0); // 300 frames = 10s

const GROUND = 950;
const Y = COLORS.yellow;

// Korean line under an English headline, with one highlighted word.
export const Kr: React.FC<{ children: React.ReactNode; delay: number; top: number; left?: number; width?: number }> = ({ children, delay, top, left = 0, width = 1920 }) => (
  <Body size={50} weight={700} delay={delay} style={{ position: "absolute", left, width, top }}>
    {children}
  </Body>
);
export const Hi: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ background: Y, padding: "0 10px", borderRadius: 8 }}>{children}</span>
);

// 1. Morning alarm (Streamline: Time Clock). "Still sleepy? / 아직 잠이 덜 깼다면?"
const SceneMorning: React.FC = () => (
  <AbsoluteFill>
    <Illus src="streamline/time-clock.svg" x={600} y={560} size={820} delay={0} seed="m1" />
    <Tag x={1220} y={300} text="7:00 AM" delay={6} seed="m2" rot={-5} size={52} />
    <Headline size={150} delay={8} seed="m3" style={{ position: "absolute", left: 1000, width: 820, top: 380 }}>
      {"Still\nsleepy?"}
    </Headline>
    <Kr delay={16} top={740} left={1000} width={820}>
      아직 잠이 <Hi>덜 깼다면</Hi>
    </Kr>
    <Sfx x={960} y={200} text="따르릉" delay={4} seed="m4" rot={10} />
    <Sparkle x={1760} y={250} size={56} delay={18} seed="m5" />
  </AbsoluteFill>
);

// 2. Grinder + bean bag. "FRESH GRIND / 갓 볶은 원두, 바로 갈아서"
export const SceneGrind: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 60 }}>
      <Headline size={150} delay={2} seed="a1">Good beans,</Headline>
    </AbsoluteFill>
    <Kr delay={8} top={250}>
      <Hi>좋은 원두는</Hi> 그대로,
    </Kr>
    <Blob x={560} y={GROUND} w={420} delay={2} seed="ab1" />
    <Blob x={1400} y={GROUND} w={440} delay={6} seed="ab2" />
    <Character data={grinder} x={560} bottom={GROUND + 10} height={560} delay={2} />
    <Character data={beanBag} x={1400} bottom={GROUND + 10} height={520} delay={6} />
    <BeanArc x1={1360} y1={520} x2={600} y2={490} lift={110} count={5} period={26} delay={10} />
    <Sfx x={300} y={500} text="드르륵" delay={14} seed="a2" rot={-10} />
    <Bean x={1660} y={GROUND - 20} size={40} rot={20} delay={14} seed="ab3" />
    <Bean x={1720} y={GROUND - 10} size={34} rot={-30} delay={18} seed="ab4" />
    <Sparkle x={960} y={700} size={64} delay={20} seed="as1" />
  </AbsoluteFill>
);

// Doodle mug that fills up with the drips.
const Mug: React.FC<{ x: number; bottom: number; delay: number }> = ({ x, bottom, delay }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const boil = useBoil("mug");
  const fill = interpolate(frame, [delay + 10, 48], [0.15, 0.75], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const w = 170;
  const h = 150;
  const top = 6 + (1 - fill) * (h - 12);
  return (
    <svg width={w + 60} height={h + 10} style={{ position: "absolute", left: x - w / 2, top: bottom - h, transform: `${boil} scale(${p})`, transformOrigin: "50% 100%", overflow: "visible" }}>
      <path d={`M ${w - 6} 40 C ${w + 50} 40, ${w + 50} 110, ${w - 10} 105`} stroke={COLORS.ink} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M 6 6 L ${w - 6} 6 L ${w - 18} ${h - 6} L 18 ${h - 6} Z`} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M 8 ${top} L ${w - 8} ${top} L ${w - 18} ${h - 8} L 18 ${h - 8} Z`} fill={COLORS.ink} />
      <rect x={24} y={top + 6} width={22} height={8} rx={4} fill={Y} />
    </svg>
  );
};

// 3. Kettle pour-over into a mug. "SLOW DRIP / 한 방울씩, 천천히"
export const SceneDrip: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 60 }}>
      <Headline size={150} delay={2} seed="b1">Fair price.</Headline>
    </AbsoluteFill>
    <Kr delay={8} top={250}>
      <Hi>가격은</Hi> 가볍게
    </Kr>
    <Blob x={760} y={GROUND} w={440} delay={2} seed="bb1" />
    <Character data={kettle} x={760} bottom={GROUND + 10} height={580} delay={2} />
    <Drips x={975} y={500} fall={290} count={4} period={20} delay={10} />
    <Mug x={1010} bottom={GROUND + 6} delay={6} />
    <Steam x={990} y={720} h={120} delay={18} seed="bs1" />
    <Steam x={1040} y={710} h={140} delay={26} seed="bs2" />
    <Sparkle x={1190} y={430} size={64} delay={16} seed="bsp1" />
    <PriceTag x={1470} top={320} delay={10} seed="bpt" />
    <Coins x={1360} y={915} delay={16} seed="bcn" />
    <Sparkle x={420} y={520} size={50} delay={22} seed="bsp2" />
    <Tag x={1520} y={770} text="부담 없는 가격" delay={14} seed="bt1" rot={-4} />
  </AbsoluteFill>
);

// 4. Thinking person (Streamline) choosing between hot moka and iced cold brew.
const SceneChoice: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 50 }}>
      <Headline size={140} delay={2} seed="c1">HOT or ICE?</Headline>
    </AbsoluteFill>
    <Kr delay={8} top={230}>
      오늘은 <Hi>어떤 쌩</Hi>으로 할까
    </Kr>
    <Illus src="streamline/thinking.svg" x={960} y={700} size={560} delay={4} seed="c2" />
    {/* hot */}
    <Blob x={380} y={GROUND} w={380} delay={6} seed="cb1" />
    <Character data={mokaPot} x={380} bottom={GROUND + 10} height={520} delay={8} />
    <Puff x={330} y={470} delay={14} seed="cp1" />
    <Puff x={450} y={440} size={90} delay={24} seed="cp2" />
    <Tag x={600} y={520} text="HOT" delay={14} seed="ct1" rot={-8} />
    {/* ice */}
    <Blob x={1540} y={GROUND} w={400} delay={10} seed="cb2" />
    <Character data={flask} x={1540} bottom={GROUND + 10} height={520} delay={12} />
    <Ice x={1320} y={560} size={80} delay={16} seed="ci1" />
    <Ice x={1780} y={500} size={70} delay={20} seed="ci2" />
    <Ice x={1800} y={760} size={84} delay={24} seed="ci3" />
    <Tag x={1330} y={420} text="ICE" delay={18} seed="ct2" rot={7} />
  </AbsoluteFill>
);

// 5. Take-out cup hurries to a busy worker (Streamline). "GRAB & GO / 바쁜 아침엔 들고 쌩—"
const SceneGrab: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 50], [260, 900], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Headline size={150} delay={2} seed="d1" style={{ position: "absolute", left: 80, width: 900, top: 60, textAlign: "left" }}>
        {"Grab & Go"}
      </Headline>
      <Kr delay={8} top={260} left={80} width={900}>
        <span style={{ display: "block", textAlign: "left" }}>
          바쁜 아침엔 <Hi>들고 쌩—</Hi>
        </span>
      </Kr>
      <Illus src="streamline/work-reminder.svg" x={1440} y={560} size={760} delay={2} seed="d2" />
      <DrawLine x={600} y={GROUND + 4} w={1100} h={30} d="M 0 15 C 200 8, 400 22, 600 14 S 900 8, 1100 16" delay={0} dur={12} seed="dg" />
      <Blob x={x} y={GROUND} w={280} seed="db" />
      <SpeedLines x={x - 140} y={740} delay={4} />
      <Character data={takeoutCup} x={x} bottom={GROUND + 10} height={500} delay={0} speed={1.3} />
      <Sfx x={x + 200} y={560} text="쌩—" delay={12} seed="dsf" rot={-6} />
    </AbsoluteFill>
  );
};

// 6. Finale: happy faces (Streamline) around the first cup.
const SceneBrand: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [8, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Sunburst x={960} y={900} r={520} delay={0} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 56 }}>
        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              left: -30,
              right: -30,
              top: "50%",
              height: "44%",
              background: Y,
              border: `5px solid ${COLORS.ink}`,
              transformOrigin: "0% 50%",
              transform: `scaleX(${sweep}) rotate(-1.2deg)`,
              borderRadius: 16,
            }}
          />
          <Headline size={190} delay={2} seed="e1" style={{ position: "relative" }}>
            SSAENG COFFEE
          </Headline>
        </div>
        <Body size={50} weight={700} delay={14} style={{ marginTop: 10 }}>
          하루가 <Hi>쌩쌩</Hi>해지는 한 잔
        </Body>
      </AbsoluteFill>
      <Illus src="streamline/happy-glad.svg" x={330} y={790} size={520} delay={10} seed="eh" />
      <Illus src="streamline/high-rating.svg" x={1600} y={790} size={540} delay={14} seed="er" />
      <Character data={cup} x={960} bottom={1060} height={540} delay={4} />
      <Steam x={930} y={460} h={120} delay={12} seed="es1" />
      <Steam x={990} y={450} h={140} delay={20} seed="es2" />
      <Sparkle x={660} y={560} size={64} delay={16} seed="esp1" />
      <Sparkle x={1270} y={600} size={54} delay={22} seed="esp2" />
      <div
        style={{
          position: "absolute",
          right: 40,
          bottom: 24,
          fontFamily: PRETENDARD,
          fontWeight: 600,
          fontSize: 18,
          color: "#8a8a8a",
        }}
      >
        Illustrations: Streamline (Sketchvalley) · Characters: LottieFiles
      </div>
    </AbsoluteFill>
  );
};

export const SsaengCoffee: React.FC = () => (
  <AbsoluteFill style={{ background: COLORS.white, fontFamily: PRETENDARD }}>
    <Series>
      {[SceneMorning, SceneGrind, SceneDrip, SceneChoice, SceneGrab, SceneBrand].map((S, i) => (
        <Series.Sequence key={i} durationInFrames={SCENES[i]}>
          <S />
        </Series.Sequence>
      ))}
    </Series>
    <Grain />
  </AbsoluteFill>
);
