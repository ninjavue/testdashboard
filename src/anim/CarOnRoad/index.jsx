import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {Onix, RoadCircle} from "../../models/";

const CarOnRoad = ({ radius = 5, speed = 1, carYOffset = 0.05 }) => {
  const carRef = useRef();
  const angleRef = useRef(0);

  useFrame((state, delta) => {
    angleRef.current += delta * speed;

    // XZ tekisligida aylanish
    const x = radius * Math.cos(angleRef.current);
    const z = radius * Math.sin(angleRef.current);

    if (carRef.current) {
      carRef.current.position.set(x, carYOffset, z);

      // 90° perpendikulyar yo‘nalish
      carRef.current.rotation.y = -angleRef.current + Math.PI;
    }
  });

  return (
    <group rotation={[Math.PI / 2, 6, 0]} position={[0, 0, .1]}>
      {/* Yo‘l */}
      <RoadCircle scale={0.6} h={4} position={[0, 0, 0]}  />

      {/* Mashina */}
      <Onix ref={carRef} scale={0.05} />
    </group>
  );
};

export default CarOnRoad;