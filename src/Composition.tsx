import React from "react";
import {
  AbsoluteFill,
  Audio,
  CalculateMetadataFunction,
  Composition,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FPS, sceneFrames, totalDurationFrames } from "./scenes";
import { Grain } from "./components/Grain";
import { Captions } from "./components/Caption";
import { Logo } from "./components/Logo";
import { SectionLabel } from "./components/SectionLabel";
import { GlitchTransition } from "./components/GlitchTransition";
import { Sfx } from "./components/Sfx";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Question } from "./scenes/Scene2Question";
import { Scene3Learning } from "./scenes/Scene3Learning";
import { Scene4Drawing } from "./scenes/Scene4Drawing";
import { Scene5Chance } from "./scenes/Scene5Chance";
import { Scene6Mistake } from "./scenes/Scene6Mistake";
import { Scene7Summary } from "./scenes/Scene7Summary";
import { Scene8Outro } from "./scenes/Scene8Outro";

type Props = {};

const calculateMetadata: CalculateMetadataFunction<Props> = () => {
  return {
    durationInFrames: totalDurationFrames,
    fps: FPS,
    width: 1080,
    height: 1920,
  };
};

export const MyComposition = () => {
  return (
    <Composition
      id="AivoAiRasm"
      component={AivoVideo}
      durationInFrames={totalDurationFrames}
      fps={FPS}
      width={1080}
      height={1920}
      calculateMetadata={calculateMetadata}
    />
  );
};

const SCENE_COMPONENTS: Record<string, React.FC> = {
  hook: Scene1Hook,
  question: Scene2Question,
  learning: Scene3Learning,
  drawing: Scene4Drawing,
  chance: Scene5Chance,
  mistake: Scene6Mistake,
  summary: Scene7Summary,
  outro: Scene8Outro,
};

const GLITCH_DURATION_SEC = 0.3;

const SceneWithTransition: React.FC<{
  sceneIndex: number;
}> = ({ sceneIndex }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = sceneFrames[sceneIndex];
  const SceneComp = SCENE_COMPONENTS[sc.id];
  const localEnd = sc.durationInFrames;
  const glitchFrames = Math.round(GLITCH_DURATION_SEC * fps);
  const glitchStartFrame = localEnd - glitchFrames;
  const glitchProgress =
    frame >= glitchStartFrame
      ? (frame - glitchStartFrame) / glitchFrames
      : 0;

  const showLogo = sc.id !== "outro";

  return (
    <AbsoluteFill>
      <SceneComp />
      {showLogo && <Logo />}
      {sc.label && <SectionLabel text={sc.label} />}
      {sceneIndex < sceneFrames.length - 1 && (
        <>
          <Sfx name="glitch-static" atFrame={glitchStartFrame} volume={0.35} />
          <GlitchTransition progress={glitchProgress} seed={sceneIndex} />
        </>
      )}
    </AbsoluteFill>
  );
};

export const AivoVideo: React.FC<Props> = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0F1530" }}>
      {sceneFrames.map((sc, i) => (
        <Sequence
          key={sc.id}
          from={sc.fromFrame}
          durationInFrames={sc.durationInFrames}
        >
          <SceneWithTransition sceneIndex={i} />
        </Sequence>
      ))}

      <Grain />
      <Captions />

      <Audio src={staticFile("assets/voiceover.wav")} />
      <AudioMusicIfPresent />
    </AbsoluteFill>
  );
};

const AudioMusicIfPresent: React.FC = () => {
  // Remotion'da <Audio> fayl topilmasa render vaqtida xato chiqaradi, shuning
  // uchun musiqa faylining borligini build vaqtida tasdiqlash README'da
  // ko'rsatilgan. Fayl kelgach shu componentni Composition.tsx da yoqing:
  // <Audio src={staticFile("assets/music.mp3")} volume={0.2} />
  return null;
};
