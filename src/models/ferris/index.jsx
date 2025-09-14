import React from 'react'
import { useGLTF } from '@react-three/drei'

const Ferris = ({ opacity = 1, ...props }) => {
  const { nodes, materials } = useGLTF('/public/models/ferris/scene.gltf')

  // Materialni klonlash va opacity qo'shish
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
      <group scale={0.001}>
        <group position={[0.001, 306.301, -69.981]} rotation={[-Math.PI / 2, 0, 0]} scale={[5.177, 6.2, 8.421]}>
          <mesh 
            geometry={nodes.Box001__0.geometry} 
            material={getClonedMaterial(materials['Scene_-_Root'])} 
            position={[0, -91.358, -17.272]}
          />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/public/models/ferris/scene.gltf')

export default Ferris
