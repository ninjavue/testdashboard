import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Rectangle from "./rectangle";

export default function Hexagon({ position, height, children, isActive, onSelect, grass=false }) {
  const radius = 5;
  const groupRef = useRef();
  const childrenGroupRef = useRef();

  const shape = useMemo(() => {
    const hexShape = new THREE.Shape();
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) hexShape.moveTo(x, y);
      else hexShape.lineTo(x, y);
    }
    hexShape.closePath();
    return hexShape;
  }, [radius]);

  const extrudeSettings = { depth: height, bevelEnabled: false };
  const defaultRotation = [Math.PI / 2, -2, 0];

  useFrame(() => {
    if (!groupRef.current) return;

    if (isActive === true) {
      groupRef.current.position.lerp(new THREE.Vector3(0, 0, 0), 0.1);
      groupRef.current.scale.lerp(new THREE.Vector3(2, 2, 1.7), 0.1);
    } else {
      groupRef.current.position.lerp(
        new THREE.Vector3(position[0], position[1], position[2] - 5),
        0.05
      );
      groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
    }

    if (childrenGroupRef.current) {
      childrenGroupRef.current.position.z = height;
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    onSelect && onSelect();
  };

  // Hexagon va children opacity
  const opacity = isActive === true ? 1 : (isActive === false ? 0.3 : 1);

  return (
    <group ref={groupRef} onClick={handleClick}>
      <mesh>
        <extrudeGeometry args={[shape, extrudeSettings]} />
        <meshStandardMaterial attach="material-0" color={grass ? "#4caf50" : "#fff"} transparent opacity={opacity} />
        <meshStandardMaterial attach="material-1" color="#fff" transparent opacity={opacity} />
        <meshStandardMaterial attach="material-2" color="#ccc" transparent opacity={opacity} />
      </mesh>
      <Rectangle
          position={[0, 4.47, 2.99]}
          rotation={[Math.PI, 0, 32.98]}
          width={0.3}
          height={isActive ? 4.4 : 5.155} 
          depth={0.3}
          isActive={isActive}
          onSelect={onSelect}
          color="#fff"
        />

        <Rectangle
          position={[3.8, -2.2, 2.99]}
          rotation={[Math.PI, 0, 3.665]}
          width={0.3}
          height={isActive ? 4.4 : 5}   
          depth={0.3}
          isActive={isActive}
          onSelect={onSelect}
          color="#fff"
        />

        <Rectangle
          position={[3.8, 2.2, 2.99]}
          rotation={[Math.PI, 0, -0.5]}
          width={0.3}
          height={isActive ? 4.4 : 5.38}
          depth={0.3}
          isActive={isActive}
          onSelect={onSelect}
          color="#fff"
        />

        <Rectangle
          position={[-3.8, 2.3, 2.99]}
          rotation={[Math.PI, 0, -2.61]}
          width={0.3}
          height={isActive ? 4.4 : 5.23}
          depth={0.3}
          isActive={isActive}
          onSelect={onSelect}
          color="#fff"
        />

        <Rectangle
          position={[-3.8, -2.1, 2.99]}
          rotation={[Math.PI, 0, -6.8]}
          width={0.3}
          height={isActive ? 4.4 : 5.23}
          depth={0.3}
          isActive={isActive}
          onSelect={onSelect}
          color="#fff"
        />

        <Rectangle
          position={[0.02, -4.40, 2.99]}
          rotation={[Math.PI, 0, 32.98]}
          width={0.3}
          height={isActive ? 4.4 : 5.27}
          depth={0.3}
          isActive={isActive}
          onSelect={onSelect}
          color="#fff"
        />


      {children && (
        <group ref={childrenGroupRef}>
          {React.Children.map(children, (child) =>
            React.cloneElement(child, {
              position: [
                child.props.position?.[0] || 0,
                child.props.position?.[1] || 0,
                child.props.h || 0,
              ],
              rotation: child.props.rotation || defaultRotation,
              opacity: opacity,
            })
          )}
        </group>
      )}
    </group>
  );
}
