import React, { useId } from "react";
import { AbsoluteFill } from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";

type Props = Record<string, never>;

// Grainy noise dissolve: the entering scene eats through the old one in blotchy, speckled patches.
const DissolvePresentation: React.FC<TransitionPresentationComponentProps<Props>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const id = useId().replace(/:/g, "");
  if (presentationDirection === "exiting") return <AbsoluteFill>{children}</AbsoluteFill>;
  const threshold = 0.82 - presentationProgress * 0.9;
  const slope = 18;
  return (
    <AbsoluteFill>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={`dz${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={5} seed={11} result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.6 0 0 0 -0.3" result="a" />
          <feComponentTransfer in="a" result="m">
            <feFuncA type="linear" slope={slope} intercept={-slope * threshold} />
          </feComponentTransfer>
          <feComposite in="SourceGraphic" in2="m" operator="in" />
        </filter>
      </svg>
      <AbsoluteFill style={{ filter: presentationProgress >= 1 ? undefined : `url(#dz${id})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

export const dissolve = (): TransitionPresentation<Props> => ({
  component: DissolvePresentation,
  props: {},
});
