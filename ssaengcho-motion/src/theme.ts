import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const COLORS = {
  yellow: "#FFD43B",
  paper: "#F5F0E6",
  ink: "#141414",
};

export const GUMI = "GumiRomance";
export const PRETENDARD = "Pretendard";

loadFont({ family: GUMI, url: staticFile("fonts/GumiRomance.woff2") });
for (const [weight, file] of [
  ["400", "Regular"],
  ["600", "SemiBold"],
  ["700", "Bold"],
  ["800", "ExtraBold"],
] as const) {
  loadFont({
    family: PRETENDARD,
    url: staticFile(`fonts/Pretendard-${file}.woff2`),
    weight,
  });
}
