import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { Updog } from "./Updog";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="Updog"
        component={Updog}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
