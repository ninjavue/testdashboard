import React, { useMemo } from "react";
import * as THREE from "three";

const Railway = ({
  points = [
    [0, 0],
    [10, 0]
  ],
  trackWidth = .5,       // ikki rels orasidagi masofa
  railWidth = 0.03,     // rels eni
  sleeperWidth = .7,   // shpal eni (yo‘lni kesib o‘tadigan uzunlik)
  sleeperHeight = 0.04,  // shpal balandligi
  sleeperSpacing = 0.2, // shpal orasidagi masofa
  railColor = "darkgray",
  sleeperColor = "#8B5A2B", // jigarrang yog'och
  ...props
}) => {
  // Egri chiziq (yo‘l markazi bo‘yicha)
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, 0, y))),
    [points]
  );

  const divisions = 200;
  const pts = useMemo(() => curve.getSpacedPoints(divisions), [curve, divisions]);

  // Relslar
  const rails = useMemo(() => {
    const left = [];
    const right = [];

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const t = curve.getTangent(i / divisions).normalize();
      const n = new THREE.Vector3(-t.z, 0, t.x).normalize();

      left.push(p.clone().add(n.clone().multiplyScalar(trackWidth / 2)));
      right.push(p.clone().add(n.clone().multiplyScalar(-trackWidth / 2)));
    }

    return { left, right };
  }, [pts, curve, trackWidth]);

  // Shpallar
  const sleepers = useMemo(() => {
    const arr = [];
    const curveLength = curve.getLength();
    const count = Math.floor(curveLength / sleeperSpacing);

    for (let i = 0; i < count; i++) {
      const u = i / count;
      const p = curve.getPointAt(u);
      const t = curve.getTangentAt(u).normalize();
      const angle = Math.atan2(t.z, t.x);

      arr.push(
        <mesh
          key={i}
          position={[p.x, -sleeperHeight / 2, p.z]}
          rotation={[0, -angle + Math.PI / 2, 0]} // ✅ 90° burildi
        >
          <boxGeometry args={[sleeperWidth, sleeperHeight, 0.1]} />
          <meshStandardMaterial color={sleeperColor} />
        </mesh>
      );
    }
    return arr;
  }, [curve, sleeperSpacing, sleeperWidth, sleeperHeight, sleeperColor]);

  return (
    <group {...props}>
      {/* Chap rels */}
      <mesh>
        <tubeGeometry
          args={[new THREE.CatmullRomCurve3(rails.left), 200, railWidth, 8, false]}
        />
        <meshStandardMaterial color={railColor} />
      </mesh>

      {/* O‘ng rels */}
      <mesh>
        <tubeGeometry
          args={[new THREE.CatmullRomCurve3(rails.right), 200, railWidth, 8, false]}
        />
        <meshStandardMaterial color={railColor} />
      </mesh>

      {/* Shpallar */}
      {sleepers}
    </group>
  );
};

export default Railway;
