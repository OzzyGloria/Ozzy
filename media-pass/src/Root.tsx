import "./index.css";
import { Composition } from "remotion";
import { MediaPass } from "./MediaPass";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MediaPass"
      component={MediaPass}
      durationInFrames={390}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
