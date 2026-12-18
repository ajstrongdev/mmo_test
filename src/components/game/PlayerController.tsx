import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as tjs from "three";
import {
  RigidBody,
  CapsuleCollider,
  useRapier,
  useBeforePhysicsStep,
  type RapierRigidBody,
  type RapierCollider,
} from "@react-three/rapier";
import { sendMovement } from "@/game_server/connection";

const movementSpeed = 5;
const sprintSpeed = 10;
const jumpForce = 8;
const gravity = 20;
const rotationSpeed = 12;

export function PlayerController() {
  const player = useRef<tjs.Group>(null!);
  const body = useRef<RapierRigidBody>(null!);
  const collider = useRef<RapierCollider>(null!);

  const { world } = useRapier();
  const camera = useThree((state) => state.camera);

  const controller = useRef<ReturnType<typeof world.createCharacterController> | null>(null);

  const grounded = useRef(false);
  const verticalVelocity = useRef(0);
  const jumpHeld = useRef(false);

  const [, getKeys] = useKeyboardControls();

  const forward = useRef(new tjs.Vector3());
  const right = useRef(new tjs.Vector3());
  const movement = useRef(new tjs.Vector3());
  const up = useRef(new tjs.Vector3(0, 1, 0));

  const targetRotation = useRef(0);

  const previousPosition = useRef(new tjs.Vector3(0, 0.05, 0));

  const cameraMovement = useRef(new tjs.Vector3());

  const networkTimer = useRef(0);

  // Init Rapier character controller.
  useEffect(() => {
    const character = world.createCharacterController(0.01);

    character.enableAutostep(0.3, 0.2, false);
    character.setMaxSlopeClimbAngle(Math.PI / 4);
    character.setMinSlopeSlideAngle(Math.PI / 4);

    controller.current = character;

    return () => {
      controller.current = null;
      world.removeCharacterController(character);
    };
  }, [world]);

  useBeforePhysicsStep(() => {
    if (!controller.current || !body.current || !collider.current) {
      return;
    }

    const keys = getKeys();
    const dt = 1 / 60;

    if (keys.jump && !jumpHeld.current && grounded.current) {
      verticalVelocity.current = jumpForce;
    }

    jumpHeld.current = keys.jump;
    verticalVelocity.current -= gravity * dt;

    camera.getWorldDirection(forward.current);

    forward.current.y = 0;
    forward.current.normalize();

    right.current.crossVectors(forward.current, up.current).normalize();

    movement.current.set(0, 0, 0);

    if (keys.forward) movement.current.add(forward.current);
    if (keys.backward) movement.current.sub(forward.current);
    if (keys.left) movement.current.sub(right.current);
    if (keys.right) movement.current.add(right.current);

    if (movement.current.lengthSq() > 0) {
      movement.current.normalize();

      targetRotation.current = Math.atan2(movement.current.x, movement.current.z);
    }

    const speed = keys.sprint ? sprintSpeed : movementSpeed;

    movement.current.multiplyScalar(speed * dt);
    movement.current.y = verticalVelocity.current * dt;

    controller.current.computeColliderMovement(collider.current, movement.current);

    const corrected = controller.current.computedMovement();
    const position = body.current.translation();

    body.current.setNextKinematicTranslation({
      x: position.x + corrected.x,
      y: position.y + corrected.y,
      z: position.z + corrected.z,
    });

    grounded.current = controller.current.computedGrounded();

    if (grounded.current && verticalVelocity.current < 0) {
      verticalVelocity.current = 0;
    }

    if (verticalVelocity.current > 0 && corrected.y < movement.current.y - 0.001) {
      verticalVelocity.current = 0;
    }
  });

  useFrame(({ camera, controls }, delta) => {
    if (!body.current || !player.current) return;

    const dt = Math.min(delta, 0.05);

    const rotationDifference = Math.atan2(
      Math.sin(targetRotation.current - player.current.rotation.y),
      Math.cos(targetRotation.current - player.current.rotation.y),
    );

    player.current.rotation.y += rotationDifference * (1 - Math.exp(-rotationSpeed * dt));

    // Follow player
    player.current.getWorldPosition(cameraMovement.current);
    networkTimer.current += delta;

    if (networkTimer.current >= 1 / 20) {
      networkTimer.current %= 1 / 20;
      const position = body.current.translation();
      sendMovement({
        x: position.x,
        y: position.y,
        z: position.z,
        rotation: player.current.rotation.y,
      });
    }

    cameraMovement.current.sub(previousPosition.current);

    camera.position.add(cameraMovement.current);

    if (controls && "target" in controls) {
      const target = controls.target as tjs.Vector3;
      target.add(cameraMovement.current);
    }

    player.current.getWorldPosition(previousPosition.current);
  });

  return (
    <RigidBody ref={body} type="kinematicPosition" colliders={false} position={[0, 0.05, 0]}>
      <CapsuleCollider ref={collider} args={[0.6, 0.4]} position={[0, 1, 0]} />

      <group ref={player}>
        <mesh position={[0, 1, 0]} castShadow>
          <capsuleGeometry args={[0.4, 1.2]} />
          <meshStandardMaterial color="#eeeeee" />
        </mesh>

        {/* Temp */}
        <mesh position={[0, 1.5, 0.38]}>
          <boxGeometry args={[0.2, 0.2, 0.15]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
      </group>
    </RigidBody>
  );
}
