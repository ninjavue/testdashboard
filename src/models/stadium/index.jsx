import React, { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'

const Stadium = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  opacity = 1,
  ...props
}) => {
  const { nodes, materials } = useGLTF('/public/models/stadium/scene.gltf')

  // Materiallarni klonlash va opacity qo‘shish
  const clonedMaterials = useMemo(() => {
    const m = {}
    for (const key in materials) {
      m[key] = materials[key].clone()
      m[key].transparent = true
      m[key].opacity = opacity
    }
    return m
  }, [materials, opacity])

  return (
    <group {...props} position={position} rotation={rotation} scale={scale} dispose={null}>
      {Object.keys(nodes).map((key) => (
        <mesh
          key={key}
          geometry={nodes[key].geometry}
          material={clonedMaterials[nodes[key].material?.name]}
        />
      ))}
    </group>
  )
}

useGLTF.preload('/public/models/stadium/scene.gltf')

export default Stadium
