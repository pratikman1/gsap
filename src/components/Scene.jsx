import React from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

const Scene = () => {
  let tex = useTexture("./image.png");
  let cylinder = useRef(null);
  useFrame((state, delta) => {
    cylinder.current.rotation.y += delta;
  });
  return (
    <group rotation={[0, 1.5, 0.5]}>
      <mesh ref={cylinder}>
        <cylinderGeometry args={[1, 1, 1, 60, 60, true]} />
        <meshStandardMaterial map={tex} transparent side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

export default Scene;
