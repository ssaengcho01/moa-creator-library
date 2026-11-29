// Music and sound effects. Drop MP3s into public/audio/ with these names;
// any file that is missing is simply skipped, so the video still renders.
import React from "react";
import { Audio, getStaticFiles, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";

const has = (name: string) => getStaticFiles().some((f) => f.name === `audio/${name}`);

// [file, start frame, volume]. Frames match the SsaengCoffeeNotes scene timing (30 fps).
const CUES: Array<[string, number, number]> = [
  ["sfx-alarm.mp3", 0, 0.6], // 따르릉 (scene 1)
  ["sfx-paper.mp3", 9, 0.8], // sticky note slaps on
  ["sfx-grinder.mp3", 45, 0.6], // 드르륵 (scene 2)
  ["sfx-pour.mp3", 100, 0.6], // drips into the mug (scene 3)
  ["sfx-pop.mp3", 147, 0.7], // moka pot pops in (scene 4)
  ["sfx-pop.mp3", 151, 0.7], // flask pops in
  ["sfx-whoosh.mp3", 200, 0.8], // take-out cup dashes (scene 5)
  ["sfx-check.mp3", 230, 0.8], // to-do tick
  ["sfx-tada.mp3", 250, 0.7], // finale (scene 6)
];

export const Soundtrack: React.FC = () => {
  const { durationInFrames, fps } = useVideoConfig();
  return (
    <>
      {has("music.mp3") ? (
        <Audio
          src={staticFile("audio/music.mp3")}
          volume={(f) =>
            interpolate(f, [0, 6, durationInFrames - fps * 0.6, durationInFrames], [0, 0.45, 0.45, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      ) : null}
      {CUES.filter(([file]) => has(file)).map(([file, from, volume], i) => (
        <Sequence key={i} from={from} durationInFrames={fps * 2} layout="none">
          <Audio src={staticFile(`audio/${file}`)} volume={volume} />
        </Sequence>
      ))}
    </>
  );
};
