import React, { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'

// ==================== Tashkent Tower ====================
const TashkentTower = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, opacity = 1 }) => {
  const { nodes, materials } = useGLTF('/models/tashkent_tower/scene.gltf')
  const towerMaterial = useMemo(() => materials.material.clone(), [materials])
  towerMaterial.transparent = true
  towerMaterial.opacity = opacity

  return (
    <group position={position} rotation={rotation} scale={scale} dispose={null}>
      <group scale={0.01}>
        <mesh
          geometry={nodes.tvtower_material_0.geometry}
          material={towerMaterial}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
      </group>
    </group>
  )
}
useGLTF.preload('/models/tashkent_tower/scene.gltf')

export default TashkentTower
