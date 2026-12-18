import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as tjs from "three";
import type { NetworkPlayer } from "@/game_server/types";

export function RemotePlayer({ player }: { player: NetworkPlayer }) {
  const group = useRef<tjs.Group>(null!);

  const target = useRef(new tjs.Vector3());

  const initialPosition = useRef<[number, number, number]>([player.x, player.y, player.z]);

  useFrame((_, delta) => {
    if (!group.current) return;

    const smoothing = 1 - Math.exp(-15 * delta);

    target.current.set(player.x, player.y, player.z);

    group.current.position.lerp(target.current, smoothing);

    const difference = Math.atan2(
      Math.sin(player.rotation - group.current.rotation.y),
      Math.cos(player.rotation - group.current.rotation.y),
    );

    group.current.rotation.y += difference * smoothing;
  });

  return (
    <group ref={group} position={initialPosition.current}>
      <mesh position={[0, 1, 0]} castShadow>
        <capsuleGeometry args={[0.4, 1.2]} />
        <meshStandardMaterial color="#6699ff" />
      </mesh>

      <mesh position={[0, 1.5, 0.38]}>
        <boxGeometry args={[0.2, 0.2, 0.15]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
    </group>
  );
}
