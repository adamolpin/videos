import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { Updog } from "./Updog";
import { StickmanDemo } from "./StickmanDemo";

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
      <Composition
        id="StickmanDemo"
        component={StickmanDemo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
