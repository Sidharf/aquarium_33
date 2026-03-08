"use client";

import { GroupProps } from "@react-three/fiber";
import { tankFilterConfig } from "@/data/mock";

type TankFilterProps = GroupProps & {
  isOn: boolean;
  onToggle: () => void;
};

export function TankFilter({ isOn, onToggle, ...props }: TankFilterProps) {
  return (
    <group {...props}>
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[0.55, 2.6, 0.55]} />
        <meshStandardMaterial color="#8A939E" metalness={0.8} roughness={0.22} />
      </mesh>

      <mesh position={[0, 2.95, 0]} onClick={onToggle}>
        <cylinderGeometry args={[0.35, 0.35, 0.2, 32]} />
        <meshStandardMaterial
          color={isOn ? "#4CD3A1" : "#FF8A65"}
          metalness={0.45}
          roughness={0.3}
          emissive={isOn ? "#145940" : "#4a1e0f"}
          emissiveIntensity={0.35}
        />
      </mesh>

      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.9, 24]} />
        <meshStandardMaterial color="#9DA8B5" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

export const scumBuildSeconds = tankFilterConfig.scumBuildSeconds;
