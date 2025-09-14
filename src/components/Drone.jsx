import React from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function Drone() {
  const { scene } = useGLTF("/drone.glb"); // make sure drone.glb is in public/
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // circular flight path
    ref.current.position.set(Math.sin(t) * 3, 2, Math.cos(t) * 3);
    ref.current.rotation.y = t;
  });

  return <primitive ref={ref} object={scene} scale={0.5} />;
}
