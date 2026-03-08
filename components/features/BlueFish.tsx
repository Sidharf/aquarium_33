"use client";

import { useFrame } from "@react-three/fiber";
import { Group, MathUtils } from "three";
import { useRef, useState } from "react";
import { blueFishConfig } from "@/data/mock";

type BlueFishProps = {
  position?: [number, number, number];
};

export function BlueFish({ position = [0, 0.3, 0] }: BlueFishProps) {
  const fishRef = useRef<Group>(null);
  const [wriggleUntil, setWriggleUntil] = useState(0);

  useFrame(({ clock }, delta) => {
    if (!fishRef.current) return;
    const t = clock.getElapsedTime();
    const wriggleActive = t < wriggleUntil;
    const speed = blueFishConfig.speed;

    fishRef.current.position.x =
      position[0] + Math.cos(t * speed * 0.9) * blueFishConfig.swimRadiusX;
    fishRef.current.position.y =
      position[1] + Math.sin(t * speed * 1.1) * blueFishConfig.swimRadiusY;
    fishRef.current.position.z =
      position[2] + Math.sin(t * speed) * blueFishConfig.swimRadiusZ;

    const targetRot = Math.sin(t * speed) * 0.3;
    fishRef.current.rotation.y = MathUtils.lerp(
      fishRef.current.rotation.y,
      targetRot,
      delta * 2.5,
    );
    fishRef.current.rotation.z = wriggleActive ? Math.sin(t * 24) * 0.25 : Math.sin(t * 2) * 0.06;
  });

  return (
    <group
      ref={fishRef}
      onClick={({ stopPropagation }) => {
        stopPropagation();
        setWriggleUntil(performance.now() / 1000 + 3);
      }}
    >
      <mesh>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshStandardMaterial color="#143C7D" roughness={0.25} metalness={0.2} />
      </mesh>

      <mesh position={[0.42, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.18, 0.35, 24]} />
        <meshStandardMaterial color="#FFD24D" roughness={0.3} />
      </mesh>

      <mesh position={[-0.43, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.22, 0.38, 24]} />
        <meshStandardMaterial color="#FFD24D" roughness={0.3} />
      </mesh>

      <mesh position={[-0.05, 0.2, 0]}>
        <coneGeometry args={[0.12, 0.3, 16]} />
        <meshStandardMaterial color="#FFD24D" roughness={0.35} />
      </mesh>

      <mesh position={[0.17, 0.08, 0.28]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0.2, 0.08, 0.32]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}
