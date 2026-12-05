import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export type SfxName =
  | "glitch-static"
  | "pop"
  | "chime"
  | "error-buzz"
  | "whoosh"
  | "dice-clack";

/**
 * One-shot sound effect. `atFrame` - shu komponent render qilinayotgan
 * Sequence/scene ichidagi LOCAL kadr raqami (useCurrentFrame() bilan bir xil
 * hisob). `volume` ixtiyoriy, 0..1.
 */
export const Sfx: React.FC<{
  name: SfxName;
  atFrame: number;
  volume?: number;
}> = ({ name, atFrame, volume = 0.7 }) => {
  if (atFrame < 0) return null;
  return (
    <Sequence from={atFrame} layout="none">
      <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
    </Sequence>
  );
};
