"use client";

import { useMemo } from "react";
import { pebbleConfig } from "@/data/mock";

export function Pebbles() {
  const seededValue = (seed: number) => {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };

  const pebbles = useMemo(
    () =>
      Array.from({ length: pebbleConfig.count }, (_, index) => ({
        x: -5 + (index % 10) * 1.1 + (seededValue(index + 1) - 0.5) * 0.15,
        z: -1.7 + Math.floor(index / 10) * 1.1 + (seededValue(index + 97) - 0.5) * 0.15,
        scale: 0.14 + seededValue(index + 211) * 0.11,
      })),
    [],
  );

  return (
    <group position={[0, -2.9, 0]}>
      {pebbles.map((pebble, index) => (
        <mesh key={`${pebble.x}-${pebble.z}-${index}`} position={[pebble.x, 0, pebble.z]}>
          <sphereGeometry args={[pebble.scale, 10, 10]} />
          <meshStandardMaterial color={index % 3 === 0 ? "#D6B087" : "#C79A6D"} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}
