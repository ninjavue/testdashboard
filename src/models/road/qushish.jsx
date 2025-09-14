import React, { useMemo } from "react";
import * as THREE from "three";

const RoadPath1 = ({
  points = [
    [0, 0],
    [5, 0]
  ],
  width = 1,
  roadColor = "darkgray",
  ...props
}) => {
  const shape = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0)))

    const divisions = 100
    const pts = curve.getSpacedPoints(divisions)

    const left = []
    const right = []

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i]
      const t = curve.getTangent(i / divisions).normalize()
      const n = new THREE.Vector3(-t.y, t.x, 0) // normal vector
      left.push(new THREE.Vector2(p.x + (width / 2) * n.x, p.y + (width / 2) * n.y))
      right.push(new THREE.Vector2(p.x - (width / 2) * n.x, p.y - (width / 2) * n.y))
    }

    return new THREE.Shape([...left, ...right.reverse()])
  }, [points, width])

  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ color: roadColor, side: THREE.DoubleSide }),
    [roadColor]
  )

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={material} {...props}>
      <shapeGeometry args={[shape]} />
    </mesh>
  )
}

export default RoadPath1
