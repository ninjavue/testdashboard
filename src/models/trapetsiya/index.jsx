import React, { useMemo } from "react";
import * as THREE from "three";

const Trapetsiya = ({
  points = [
    [0, 0],
    [5, 0]
  ],
  width = 2,        // yo‘l eni
  cutAngle = 1.8,   // yon qirqish (katta bo‘lsa, uchburchak qiyshayadi)
  roadColor = "darkgray",
  ...props
}) => {
  const shape = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      points.map(([x, y]) => new THREE.Vector3(x, y, 0))
    );

    const divisions = 100;
    const pts = curve.getSpacedPoints(divisions);

    const left = [];
    const right = [];

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const t = curve.getTangent(i / divisions).normalize();

      // Yon normal (asosiy chap-o‘ng)
      const n = new THREE.Vector3(-t.y, t.x, 0);

      // Trapetsiya effekti uchun: tangentialdan ham qo‘shamiz
      const skew = new THREE.Vector3(t.x, t.y, 0).multiplyScalar(
        (i - divisions / 2) * cutAngle / divisions
      );

      const offset = n.clone().multiplyScalar(width / 2);

      left.push(new THREE.Vector2(p.x + offset.x + skew.x, p.y + offset.y + skew.y));
      right.push(new THREE.Vector2(p.x - offset.x - skew.x, p.y - offset.y - skew.y));
    }

    return new THREE.Shape([...left, ...right.reverse()]);
  }, [points, width, cutAngle]);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: roadColor,
        side: THREE.DoubleSide,
      }),
    [roadColor]
  );

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={material} {...props}>
      <shapeGeometry args={[shape]} />
    </mesh>
  );
};

export default Trapetsiya;
