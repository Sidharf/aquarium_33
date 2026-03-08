"use client";

import { useFrame } from "@react-three/fiber";
import { Group, MathUtils } from "three";
import { useRef } from "react";
import { orangeFishConfig } from "@/data/mock";

type OrangeFishProps = {
  anchor?: [number, number, number];
};

export function OrangeFish({ anchor = [3.4, -1.9, 1.2] }: OrangeFishProps) {
  const ref = useRef<Group>(null);

  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * orangeFishConfig.speed;
    ref.current.position.x = anchor[0] + Math.cos(t * 1.1) * orangeFishConfig.swimRadiusX;
    ref.current.position.y = anchor[1] + Math.sin(t * 0.8) * orangeFishConfig.swimRadiusY;
    ref.current.position.z = anchor[2] + Math.sin(t * 1.2) * orangeFishConfig.swimRadiusZ;
    ref.current.rotation.y = MathUtils.lerp(ref.current.rotation.y, Math.sin(t) * 0.6, delta * 3);
  });

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.36, 32, 32]} />
        <meshStandardMaterial color="#FF8A2A" roughness={0.25} metalness={0.08} />
      </mesh>

      {[-0.14, 0.02, 0.18].map((x) => (
        <mesh key={x} position={[x, 0, 0.25]}>
          <boxGeometry args={[0.07, 0.5, 0.06]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
        </mesh>
      ))}

      <mesh position={[-0.35, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.16, 0.3, 18]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
      </mesh>
    </group>
  );
}
