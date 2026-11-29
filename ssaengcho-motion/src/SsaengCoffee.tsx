import React from "react";
import { AbsoluteFill, interpolate, Series, useCurrentFrame } from "remotion";
import { COLORS, PRETENDARD } from "./theme";
import { Grain } from "./Grain";
import { Body, Character, Headline } from "./parts";
import { Bean, BeanArc, Blob, Clock, DrawLine, Drips, Ice, Puff, Sfx, Sparkle, SpeedLines, Steam, Sunburst, Tag, useBoil } from "./doodles";

import grinder from "./lottie/grinder.json";
import beanBag from "./lottie/beanBag.json";
import kettle from "./lottie/kettle.json";
import mokaPot from "./lottie/mokaPot.json";
import coffeePot from "./lottie/coffeePot.json";
import takeoutCup from "./lottie/takeoutCup.json";
import milkBox from "./lottie/milkBox.json";
import flask from "./lottie/flask.json";
import cup from "./lottie/cup.json";

export const SCENES = [60, 60, 60, 54, 66];
export const TOTAL = SCENES.reduce((a, b) => a + b, 0); // 300 frames = 10s

const GROUND = 950;

// 1. The bean bag tosses beans into the grinder. "갓 볶은 원두를 바로 갈아서"
const SceneGrind: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 64 }}>
      <Headline size={112} delay={2} seed="a1">{"갓 볶은 원두를\n바로 갈아서"}</Headline>
    </AbsoluteFill>
    <Blob x={560} y={GROUND} w={420} delay={2} seed="ab1" />
    <Blob x={1400} y={GROUND} w={440} delay={6} seed="ab2" />
    <Character data={grinder} x={560} bottom={GROUND + 10} height={600} delay={4} />
    <Character data={beanBag} x={1400} bottom={GROUND + 10} height={560} delay={8} />
    <BeanArc x1={1360} y1={470} x2={600} y2={440} lift={110} count={5} period={30} delay={14} />
    <Sfx x={300} y={470} text="드르륵" delay={20} seed="a2" rot={-10} />
    <Bean x={1660} y={GROUND - 20} size={40} rot={20} delay={18} seed="ab3" />
    <Bean x={1720} y={GROUND - 10} size={34} rot={-30} delay={22} seed="ab4" />
    <Bean x={240} y={GROUND - 14} size={36} rot={50} delay={24} seed="ab5" />
    <Sparkle x={960} y={600} size={70} delay={26} seed="as1" />
    <Body size={40} delay={30} style={{ position: "absolute", left: 0, right: 0, top: 992 }}>
      매일 아침, 필요한 만큼만 갈아요
    </Body>
  </AbsoluteFill>
);

// A doodle mug that catches the drips.
const Mug: React.FC<{ x: number; bottom: number; delay: number }> = ({ x, bottom, delay }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const boil = useBoil("mug");
  const fill = interpolate(frame, [delay + 10, 58], [0.15, 0.75], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const w = 170;
  const h = 150;
  return (
    <svg width={w + 60} height={h + 10} style={{ position: "absolute", left: x - w / 2, top: bottom - h, transform: `${boil} scale(${p})`, transformOrigin: "50% 100%", overflow: "visible" }}>
      <path d={`M ${w - 6} 40 C ${w + 50} 40, ${w + 50} 110, ${w - 10} 105`} stroke={COLORS.ink} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M 6 6 L ${w - 6} 6 L ${w - 18} ${h - 6} L 18 ${h - 6} Z`} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M ${6 + 2} ${6 + (1 - fill) * (h - 12)} L ${w - 8} ${6 + (1 - fill) * (h - 12)} L ${w - 18} ${h - 8} L 18 ${h - 8} Z`} fill={COLORS.ink} />
      <rect x={24} y={6 + (1 - fill) * (h - 12) + 6} width={22} height={8} rx={4} fill={COLORS.yellow} />
    </svg>
  );
};

// 2. Kettle pour-over. "천천히, 정성껏 내려요"
const ScenePour: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 70 }}>
      <Headline size={116} delay={2} seed="b1">천천히, 정성껏 내려요</Headline>
    </AbsoluteFill>
    <Blob x={680} y={GROUND} w={440} delay={2} seed="bb1" />
    <Blob x={1450} y={GROUND} w={420} delay={6} seed="bb2" />
    <Character data={kettle} x={680} bottom={GROUND + 10} height={620} delay={4} />
    <Character data={coffeePot} x={1450} bottom={GROUND + 10} height={560} delay={8} />
    <Drips x={912} y={470} fall={300} count={4} period={20} delay={14} />
    <Mug x={940} bottom={GROUND + 6} delay={10} />
    <Steam x={920} y={700} h={130} delay={22} seed="bs1" />
    <Steam x={970} y={690} h={150} delay={30} seed="bs2" />
    <Steam x={1420} y={330} h={150} delay={18} seed="bs3" />
    <Steam x={1480} y={320} h={130} delay={28} seed="bs4" />
    <Sparkle x={1180} y={420} size={64} delay={24} seed="bsp1" />
    <Sparkle x={300} y={420} size={50} delay={30} seed="bsp2" />
    <Tag x={1700} y={560} text="핸드드립" delay={26} seed="bt1" rot={8} />
  </AbsoluteFill>
);

// 3. Moka pot (hot) vs cold-brew flask (iced). "오늘은 어떤 한 잔?"
const SceneHotIce: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 60 }}>
      <Headline size={112} delay={2} seed="c1">오늘은 어떤 한 잔?</Headline>
    </AbsoluteFill>
    <DrawLine x={960} y={640} w={20} h={560} d="M 10 0 L 10 560" delay={4} dur={16} seed="cdl" />
    {/* hot side */}
    <Blob x={520} y={GROUND} w={400} delay={4} seed="cb1" />
    <Character data={mokaPot} x={520} bottom={GROUND + 10} height={600} delay={6} />
    <Puff x={470} y={360} delay={14} seed="cp1" />
    <Puff x={600} y={330} size={90} delay={26} seed="cp2" />
    <Tag x={790} y={430} text="HOT" delay={18} seed="ct1" rot={-8} />
    <Body size={44} weight={800} delay={22} style={{ position: "absolute", left: 160, width: 720, top: 980 }}>
      모카포트로 <span style={{ background: COLORS.yellow, padding: "0 8px" }}>진하게</span>
    </Body>
    {/* iced side */}
    <Blob x={1400} y={GROUND} w={420} delay={8} seed="cb2" />
    <Character data={flask} x={1400} bottom={GROUND + 10} height={600} delay={10} />
    <Ice x={1150} y={520} size={86} delay={16} seed="ci1" />
    <Ice x={1660} y={440} size={74} delay={20} seed="ci2" />
    <Ice x={1690} y={720} size={90} delay={24} seed="ci3" />
    <Ice x={1130} y={760} size={68} delay={28} seed="ci4" />
    <Tag x={1150} y={360} text="ICE" delay={22} seed="ct2" rot={7} />
    <Body size={44} weight={800} delay={26} style={{ position: "absolute", left: 1040, width: 720, top: 980 }}>
      콜드브루로 <span style={{ background: COLORS.yellow, padding: "0 8px" }}>시원하게</span>
    </Body>
  </AbsoluteFill>
);

// 4. Take-out cup hurries across. "바쁜 아침엔 테이크아웃도 쌩—"
const SceneTakeout: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 54], [420, 1240]);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 64, gap: 6 }}>
        <Headline size={112} delay={2} seed="d1">바쁜 아침엔</Headline>
        <Headline size={112} delay={8} seed="d2">
          테이크아웃도 <span style={{ background: COLORS.yellow, padding: "0 14px", borderRadius: 12 }}>쌩—</span>
        </Headline>
      </AbsoluteFill>
      <Clock x={1660} y={220} size={170} delay={6} seed="dc" />
      <DrawLine x={960} y={GROUND + 4} w={1800} h={30} d="M 0 15 C 300 8, 600 22, 900 14 S 1500 8, 1800 16" delay={0} dur={14} seed="dg" />
      <Blob x={x} y={GROUND} w={300} seed="db" />
      <SpeedLines x={x - 150} y={720} delay={4} />
      <Character data={takeoutCup} x={x} bottom={GROUND + 10} height={560} delay={0} speed={1.3} />
      <Sparkle x={x + 260} y={520} size={54} delay={14} seed="ds1" />
      <Sfx x={x - 330} y={480} text="쌩—" delay={12} seed="dsf" rot={-6} />
    </AbsoluteFill>
  );
};

// 5. Finale: brand, first cup of the day.
const SceneBrand: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Sunburst x={960} y={900} r={520} delay={0} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 60 }}>
        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              left: -30,
              right: -30,
              top: "50%",
              height: "44%",
              background: COLORS.yellow,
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
        <Body size={48} weight={700} delay={20} style={{ marginTop: 10 }}>
          오늘의 첫 잔, 쌩커피에서
        </Body>
      </AbsoluteFill>
      <Blob x={330} y={1040} w={320} delay={12} seed="eb1" />
      <Blob x={1590} y={1040} w={320} delay={16} seed="eb2" />
      <Character data={milkBox} x={330} bottom={1050} height={430} delay={14} />
      <Character data={cup} x={960} bottom={1060} height={540} delay={6} />
      <Character data={grinder} x={1590} bottom={1050} height={430} delay={18} flip />
      <Steam x={930} y={460} h={120} delay={16} seed="es1" />
      <Steam x={990} y={450} h={140} delay={24} seed="es2" />
      <Sparkle x={620} y={560} size={70} delay={20} seed="esp1" />
      <Sparkle x={1310} y={600} size={56} delay={26} seed="esp2" />
      <Sparkle x={140} y={420} size={46} delay={30} seed="esp3" fill={COLORS.white} />
      <Sparkle x={1790} y={430} size={52} delay={34} seed="esp4" fill={COLORS.white} />
      <Bean x={600} y={1010} size={38} rot={30} delay={24} seed="ebn1" />
      <Bean x={1320} y={1020} size={42} rot={-20} delay={28} seed="ebn2" />
      <Bean x={1210} y={1045} size={30} rot={70} delay={32} seed="ebn3" />
    </AbsoluteFill>
  );
};

export const SsaengCoffee: React.FC = () => (
  <AbsoluteFill style={{ background: COLORS.white, fontFamily: PRETENDARD }}>
    <Series>
      {[SceneGrind, ScenePour, SceneHotIce, SceneTakeout, SceneBrand].map((S, i) => (
        <Series.Sequence key={i} durationInFrames={SCENES[i]}>
          <S />
        </Series.Sequence>
      ))}
    </Series>
    <Grain />
  </AbsoluteFill>
);
