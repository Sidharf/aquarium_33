"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { useEffect, useState } from "react";
import { tankDimensions } from "@/data/mock";
import { TankFilter, scumBuildSeconds } from "@/components/features/TankFilter";
import { BlueFish } from "@/components/features/BlueFish";
import { OrangeFish } from "@/components/features/OrangeFish";
import { Shipwreck } from "@/components/features/Shipwreck";
import { Waterline } from "@/components/features/Waterline";
import { Pebbles } from "@/components/features/Pebbles";
import { Plant } from "@/components/features/Plant";

function TankGlass({ scumLevel }: { scumLevel: number }) {
  return (
    <group>
      <mesh position={[0, 0, -tankDimensions.depth / 2]}>
        <planeGeometry args={[tankDimensions.width, tankDimensions.height]} />
        <meshPhysicalMaterial color="#CFEFFF" transparent opacity={0.16} roughness={0.08} />
      </mesh>
      <mesh position={[0, 0, tankDimensions.depth / 2]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[tankDimensions.width, tankDimensions.height]} />
        <meshPhysicalMaterial color="#CFEFFF" transparent opacity={0.1} roughness={0.1} />
      </mesh>
      <mesh position={[-tankDimensions.width / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[tankDimensions.depth, tankDimensions.height]} />
        <meshPhysicalMaterial color="#D8F5FF" transparent opacity={0.15} roughness={0.1} />
      </mesh>
      <mesh position={[tankDimensions.width / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[tankDimensions.depth, tankDimensions.height]} />
        <meshPhysicalMaterial color="#D8F5FF" transparent opacity={0.1} roughness={0.1} />
      </mesh>

      <mesh position={[0, 0, tankDimensions.depth / 2 + 0.02]}>
        <planeGeometry args={[tankDimensions.width, tankDimensions.height]} />
        <meshStandardMaterial color="#5B8F57" transparent opacity={scumLevel * 0.4} />
      </mesh>
    </group>
  );
}

function AquariumWorld() {
  const [filterOn, setFilterOn] = useState(true);
  const [lastOffAt, setLastOffAt] = useState<number | null>(null);
  const [nowSeconds, setNowSeconds] = useState(() => performance.now() / 1000);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowSeconds(performance.now() / 1000);
    }, 120);
    return () => window.clearInterval(interval);
  }, []);

  const scumLevel =
    filterOn || lastOffAt === null ? 0 : Math.min(1, (nowSeconds - lastOffAt) / scumBuildSeconds);

  const handleToggleFilter = () => {
    setFilterOn((prev) => {
      const next = !prev;
      if (!next) setLastOffAt(performance.now() / 1000);
      if (next) setLastOffAt(null);
      return next;
    });
  };

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[6, 8, 5]} intensity={1.2} />
      <pointLight position={[0, 2.2, 0]} intensity={0.7} color="#7BC8FF" />
      <Environment preset="sunset" />

      <TankGlass scumLevel={scumLevel} />
      <Waterline clarity={1 - scumLevel * 0.5} />
      <TankFilter position={[-5.2, -0.5, -2]} isOn={filterOn} onToggle={handleToggleFilter} />
      <BlueFish />
      <OrangeFish />
      <Shipwreck />
      <Pebbles />
      <Plant />

      <mesh position={[0, -3.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[tankDimensions.width, tankDimensions.depth]} />
        <meshStandardMaterial color="#B58B65" roughness={0.95} />
      </mesh>
    </>
  );
}

export function AquariumScene() {
  return (
    <div className="h-[78vh] w-full overflow-hidden rounded-2xl border border-[#E6EAF0] bg-[#0D1C2E] shadow-xl">
      <Canvas camera={{ position: [0, 0.5, 10.5], fov: 45 }}>
        <AquariumWorld />
        <OrbitControls enablePan={false} maxDistance={12} minDistance={8} maxPolarAngle={1.7} />
      </Canvas>
    </div>
  );
}
