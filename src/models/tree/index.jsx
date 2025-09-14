import React, { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'

const Tree = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...props }) => {
  const { nodes, materials } = useGLTF('public/models/tree/scene.gltf')

  const leafMaterial = useMemo(() => materials['leafes_Mat.001'], [materials])
  const trunkMaterial = useMemo(() => materials['trunk_Mat.001'], [materials])

  return (
    <group {...props} position={position} rotation={rotation} scale={scale} dispose={null}>
      <group scale={0.01}>
        <mesh geometry={nodes.oak_01_leafes_Mat001_0.geometry} material={leafMaterial} />
        <mesh geometry={nodes.oak_01_leafes_Mat001_0_1.geometry} material={leafMaterial} />
        <mesh geometry={nodes.oak_01001_trunk_Mat001_0.geometry} material={trunkMaterial} />
        <mesh geometry={nodes.oak_01001_trunk_Mat001_0_1.geometry} material={trunkMaterial} />
        <mesh geometry={nodes.oak_01001_trunk_Mat001_0_2.geometry} material={trunkMaterial} />
      </group>
    </group>
  )
}

useGLTF.preload('public/models/tree/scene.gltf')

export default Tree
