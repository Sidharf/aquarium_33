"use client";

import { Text } from "@react-three/drei";
import { shipwreckConfig } from "@/data/mock";

export function Shipwreck() {
  return (
    <group position={[-4, -2.45, -0.4]} rotation={[0, 0.2, 0.12]}>
      <mesh>
        <boxGeometry args={[2.6, 0.9, 1]} />
        <meshStandardMaterial color="#6F4E37" roughness={0.88} />
      </mesh>

      <mesh position={[-0.9, 0.35, 0.2]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[0.9, 0.5, 0.6]} />
        <meshStandardMaterial color="#7B5A44" roughness={0.92} />
      </mesh>

      <Text
        position={[0.15, 0.08, 0.53]}
        fontSize={0.22}
        color="#101010"
        anchorX="center"
        anchorY="middle"
      >
        {shipwreckConfig.label}
      </Text>
    </group>
  );
}
