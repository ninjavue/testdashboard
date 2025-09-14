import React, { useMemo } from "react";
import * as THREE from "three";

const HalfCircleRailway = ({
  radius = 5,           // yarim aylana radiusi
  segments = 100,       // nechta bo‘lakka bo‘linishi
  trackWidth = 0.5,     // ikki rels orasidagi masofa
  railWidth = 0.03,     // rels eni
  sleeperWidth = 0.7,   // shpal eni
  sleeperHeight = 0.04, // shpal balandligi
  sleeperSpacing = 0.2, // shpal orasidagi masofa
  railColor = "darkgray",
  sleeperColor = "#8B5A2B",
  ...props
}) => {
  // Yarim aylana nuqtalari (0 → π)
  const points = useMemo(() => {
    const arr = [];
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI; // 0° → 180°
      const x = Math.cos(theta) * radius;
      const y = Math.sin(theta) * radius;
      arr.push(new THREE.Vector3(x, 0, y));
    }
    return arr;
  }, [radius, segments]);

  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);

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
          rotation={[0, -angle + Math.PI / 2, 0]} // ✅ relsga perpendikulyar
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

export default HalfCircleRailway;
