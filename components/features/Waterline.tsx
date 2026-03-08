"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Mesh } from "three";
import { waterlineConfig } from "@/data/mock";

type WaterlineProps = {
  clarity: number;
};

export function Waterline({ clarity }: WaterlineProps) {
  const meshRef = useRef<Mesh>(null);
  const bubbles = Array.from({ length: waterlineConfig.bubbleCount }, (_, index) => ({
    x: -4 + index * 0.8,
    z: index % 2 === 0 ? -1.2 : 1.2,
    offset: index * 0.4,
  }));

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime() * waterlineConfig.shimmerSpeed;
    meshRef.current.position.y = 2.1 + Math.sin(t) * waterlineConfig.waveAmplitude;
  });

  return (
    <group>
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 2.1, 0]}>
        <planeGeometry args={[11.3, 4.7, 48, 48]} />
        <meshPhysicalMaterial
          color="#7BC8FF"
          transparent
          opacity={0.6 + clarity * 0.2}
          roughness={0.08}
          transmission={0.85}
          thickness={0.7}
        />
      </mesh>

      {bubbles.map((bubble) => (
        <mesh
          key={`${bubble.x}-${bubble.z}`}
          position={[
            bubble.x,
            1.7 + Math.sin(bubble.offset) * 0.1,
            bubble.z,
          ]}
        >
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial color="#D5F0FF" emissive="#7BC8FF" emissiveIntensity={0.4} />
        </mesh>
      ))}
    </group>
  );
}
