import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { GAME_CONFIG } from "../../data/game-config";
import { Character } from "../character/character";
import { Floor } from "./floor";
import { GameLoop } from "../../app/game-loop";

const { BACKGROUND_COLOR, CAMERA, LIGHTING } = GAME_CONFIG.SCENE;

export function Scene() {
  return (
    <Canvas shadows camera={{ position: CAMERA.POSITION, fov: CAMERA.FOV }}>
      <color attach="background" args={[BACKGROUND_COLOR]} />
      <ambientLight intensity={LIGHTING.AMBIENT_INTENSITY} />
      <directionalLight
        position={LIGHTING.DIRECTIONAL.POSITION}
        intensity={LIGHTING.DIRECTIONAL.INTENSITY}
        castShadow
        shadow-mapSize-width={LIGHTING.DIRECTIONAL.SHADOW_MAP_SIZE}
        shadow-mapSize-height={LIGHTING.DIRECTIONAL.SHADOW_MAP_SIZE}
      />
      <Physics gravity={[0, -20, 0]} debug>
        <Floor />
        <Character />
        <GameLoop />
      </Physics>
    </Canvas>
  );
}
