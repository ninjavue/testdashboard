import React, { useMemo } from "react";
import * as THREE from "three";

const SemiCircleRoad = ({
  radius = 2.5,
  width = 1,
  segments = 50,
  roadColor = "darkgray",
  ...props
}) => {
  const shape = useMemo(() => {
    // yarim aylana nuqtalari (0 dan PI gacha)
    const arc = new THREE.ArcCurve(0, 0, radius, 0, Math.PI, false)
    const arcPoints = arc.getPoints(segments).map(p => [p.x, p.y])

    const curve = new THREE.CatmullRomCurve3(
      arcPoints.map(([x, y]) => new THREE.Vector3(x, y, 0))
    )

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
  }, [radius, width, segments])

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

export default SemiCircleRoad;
