import { Composition, registerRoot } from "remotion";
import { Root } from "./Root";

registerRoot(Root);

export const PaveVideo = () => (
  <Composition
    id="Root"
    component={Root}
    durationInFrames={1350} // 45s @ 30fps
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{}}
  />
);
