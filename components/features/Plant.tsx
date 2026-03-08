"use client";

import { ThreeEvent, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { Group, MathUtils } from "three";
import { plantConfig } from "@/data/mock";

export function Plant() {
  const ref = useRef<Group>(null);
  const dragOffsetRef = useRef(0);
  const [dragging, setDragging] = useState(false);

  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    const sway = Math.sin(clock.getElapsedTime() * 1.8) * plantConfig.swayStrength;
    const target = sway + dragOffsetRef.current;
    ref.current.rotation.z = MathUtils.lerp(ref.current.rotation.z, target, delta * 4);
    dragOffsetRef.current = MathUtils.lerp(
      dragOffsetRef.current,
      0,
      delta * plantConfig.dragElasticity * 10,
    );
  });

  const onPointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setDragging(true);
  };

  const onPointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!dragging) return;
    event.stopPropagation();
    dragOffsetRef.current = (event.point.x + 3.2) * 0.09;
  };

  const onPointerUp = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setDragging(false);
    dragOffsetRef.current = -dragOffsetRef.current * 0.7;
  };

  return (
    <group
      ref={ref}
      position={[3.6, -2.5, -0.6]}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerOut={() => setDragging(false)}
    >
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.06, 0.09, 1.8, 12]} />
        <meshStandardMaterial color="#2DAA70" roughness={0.55} />
      </mesh>

      {[-0.35, 0, 0.35].map((x) => (
        <mesh key={x} position={[x, 1.3, 0.05]}>
          <sphereGeometry args={[0.25, 12, 12]} />
          <meshStandardMaterial color="#4CD3A1" roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}
