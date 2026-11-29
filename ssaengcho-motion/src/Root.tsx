import { Composition } from "remotion";
import "./theme";
import { SsaengCoffee, TOTAL } from "./SsaengCoffee";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition id="SsaengCoffee" component={SsaengCoffee} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
  );
};
