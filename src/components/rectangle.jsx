import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Rectangle({ 
  position = [0, 0, 0], 
  width = 10, 
  height = 6, 
  depth = 3, 
  isActive, 
  onSelect, 
  color = "#fff", 
  rotation = [Math.PI / 2, 0, 0]
}) {
  const groupRef = useRef();
  const childrenGroupRef = useRef();

  // To'rtburchak shakl
  const shape = useMemo(() => {
    const rectShape = new THREE.Shape();
    rectShape.moveTo(-width / 2, -height / 2);
    rectShape.lineTo(width / 2, -height / 2);
    rectShape.lineTo(width / 2, height / 2);
    rectShape.lineTo(-width / 2, height / 2);
    rectShape.closePath();
    return rectShape;
  }, [width, height]);

  const extrudeSettings = { depth: depth, bevelEnabled: false };

  useFrame(() => {
    if (!groupRef.current) return;

    if (isActive) {
      groupRef.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.1);
    } else {
      groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
    }

    if (childrenGroupRef.current) {
      childrenGroupRef.current.position.z = depth;
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    onSelect && onSelect();
  };

  return (
    <group ref={groupRef} position={position} rotation={rotation} onClick={handleClick}>
      {/* To'rtburchak asos */}
      <mesh>
        <extrudeGeometry args={[shape, extrudeSettings]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}
