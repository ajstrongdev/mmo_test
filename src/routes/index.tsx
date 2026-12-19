import { createFileRoute } from "@tanstack/react-router";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, KeyboardControls, Sky, Grid } from "@react-three/drei";
import { PlayerController } from "../components/game/PlayerController";
import { MOUSE } from "three";
import { Physics, RigidBody } from "@react-three/rapier";
import { Suspense } from "react";
import { HUD } from "#/components/hud/HUD";
import { useEffect } from "react";
import { connectToGameServer, disconnect } from "@/game_server/connection";
import { OtherPlayers } from "@/components/game/OtherPlayers";
import { WindowManager } from "#/components/hud/WindowManager";

export const Route = createFileRoute("/")({
  ssr: false,
  component: Game,
});

const keyMap = [
  { name: "forward", keys: ["KeyW", "ArrowUp"] },
  { name: "backward", keys: ["KeyS", "ArrowDown"] },
  { name: "left", keys: ["KeyA", "ArrowLeft"] },
  { name: "right", keys: ["KeyD", "ArrowRight"] },
  { name: "sprint", keys: ["ShiftLeft", "ShiftRight"] },
  { name: "jump", keys: ["Space"] },
];

function Game() {
  useEffect(() => {
    connectToGameServer();

    return () => disconnect();
  }, []);

  return (
    <div style={{ width: "100vw", height: "100dvh" }}>
      <KeyboardControls map={keyMap}>
        <Canvas shadows camera={{ position: [0, 4, 8], fov: 60 }}>
          <Suspense fallback={null}>
            <Physics gravity={[0, -20, 0]} debug>
              <Sky sunPosition={[100, 20, 100]} />

              <ambientLight intensity={0.5} />

              <directionalLight position={[10, 10, 5]} intensity={2} castShadow />

              <RigidBody type="fixed" colliders="trimesh">
                <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                  <planeGeometry args={[100, 100]} />
                  <meshStandardMaterial color="#659447" />
                </mesh>
              </RigidBody>

              <RigidBody type="fixed" colliders="cuboid">
                <mesh position={[4, 1, 4]} castShadow receiveShadow>
                  <boxGeometry args={[2, 2, 2]} />
                  <meshStandardMaterial color="#996644" />
                </mesh>
              </RigidBody>

              <RigidBody colliders="cuboid" position={[4, 8, 4]}>
                <mesh castShadow>
                  <boxGeometry args={[1, 1, 1]} />
                  <meshStandardMaterial color="#8844cc" />
                </mesh>
              </RigidBody>

              <Grid
                args={[100, 100]}
                position={[0, 0.01, 0]}
                cellColor="#507535"
                sectionColor="#507535"
                fadeDistance={40}
              />

              <PlayerController />
              <OtherPlayers />

              <OrbitControls
                makeDefault
                target={[0, 1, 0]}
                enablePan={false}
                minDistance={3}
                maxDistance={15}
                minPolarAngle={0.1}
                maxPolarAngle={Math.PI / 2 - 0.05}
                mouseButtons={{
                  LEFT: undefined,
                  MIDDLE: MOUSE.DOLLY,
                  RIGHT: MOUSE.ROTATE,
                }}
              />
            </Physics>
          </Suspense>
        </Canvas>
        <HUD />
        <WindowManager />
      </KeyboardControls>
    </div>
  );
}
