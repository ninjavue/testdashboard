import React from 'react'
import { useGLTF } from '@react-three/drei'

const Lake = ({ opacity = 1, ...props }) => {
  const { nodes, materials } = useGLTF('public/models/lake/scene.gltf')

  // Materialni klonlash va opacity qo‘shish
  const getClonedMaterial = React.useCallback(
    (material) => {
      const mat = material.clone()
      mat.transparent = true
      mat.opacity = opacity
      return mat
    },
    [opacity]
  )

  return (
    <group {...props} dispose={null}>
      <group scale={0.01}>
        <group rotation={[-Math.PI / 2, 0, 0]} scale={123.925}>
          <mesh 
            geometry={nodes.Landscape002_Landscape002_NormalOnly_0.geometry} 
            material={getClonedMaterial(materials['Landscape.002_NormalOnly'])} 
          />
          <mesh 
            geometry={nodes.Landscape002_Material003_0.geometry} 
            material={getClonedMaterial(materials['Material.003'])} 
          />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('public/models/lake/scene.gltf')

export default Lake
