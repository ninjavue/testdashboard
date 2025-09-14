import React, { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'

const RealisticTree = ({ scale = 0.01, position = [0, 0, 0], ...props }) => {
  const { nodes, materials } = useGLTF('public/models/realistic_tree/scene.gltf')

  // Materiallar bir martada yaratilib reuse qilinadi
  const treeMaterials = useMemo(() => ({
    bark: materials.Euro_Beech_Bark,
    leaf: materials.Euro_Beech_Leaf
  }), [materials])

  return (
    <group {...props} position={position} scale={scale} dispose={null}>
      <mesh geometry={nodes.Euro_Beech_7_Euro_Beech_Bark_0.geometry} material={treeMaterials.bark} />
      <mesh geometry={nodes.Euro_Beech_7_Euro_Beech_Leaf_0.geometry} material={treeMaterials.leaf} />
    </group>
  )
}

useGLTF.preload('public/models/realistic_tree/scene.gltf')

export default RealisticTree
