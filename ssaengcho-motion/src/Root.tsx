import { Composition } from "remotion";
import "./theme";
import { SsaengCoffee, TOTAL } from "./SsaengCoffee";
import { NOTE_TOTAL, SsaengCoffeeNotes } from "./SsaengCoffeeNotes";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="SsaengCoffee" component={SsaengCoffee} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
      <Composition id="SsaengCoffeeNotes" component={SsaengCoffeeNotes} durationInFrames={NOTE_TOTAL} fps={30} width={1920} height={1080} />
    </>
  );
};
