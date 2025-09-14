import React, { useMemo } from 'react'
import * as THREE from 'three'

const RoadCircle = ({
  outerRadius = 5.1,
  innerRadius = 4.5,
  lineWidth = 0.04,
  lineColor = 'white',
  roadColor = 'darkgray',
  segments = 128,
  ...props
}) => {
  const midRadius = (outerRadius + innerRadius) / 2

  // Materiallar bir martada yaratiladi
  const materials = useMemo(() => ({
    road: new THREE.MeshStandardMaterial({ color: roadColor, side: THREE.DoubleSide }),
    line: new THREE.MeshStandardMaterial({ color: lineColor, side: THREE.DoubleSide }),
  }), [roadColor, lineColor])

  return (
    <group {...props}>
      {/* Asosiy yo‘l */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={materials.road}>
        <ringGeometry args={[innerRadius, outerRadius, segments, 1]} />
      </mesh>

      {/* O‘rtadagi chiziq */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={materials.line}>
        <ringGeometry args={[midRadius - lineWidth / 2, midRadius + lineWidth / 2, segments, 1]} />
      </mesh>
    </group>
  )
}

export default RoadCircle
