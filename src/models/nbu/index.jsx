import React from 'react'
import { useGLTF } from '@react-three/drei'

const Nbu = ({ opacity = 1, ...props }) => {
  const { nodes, materials } = useGLTF('public/models/nbu/nbu.gltf')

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
      <mesh geometry={nodes.mesh_0_14.geometry} material={getClonedMaterial(materials.Material27)} />
      <mesh geometry={nodes.mesh_0_15.geometry} material={getClonedMaterial(materials.Material34)} />
      <mesh geometry={nodes.mesh_0_16.geometry} material={getClonedMaterial(materials.Material35)} />
      <mesh geometry={nodes.mesh_0_17.geometry} material={getClonedMaterial(materials.Material33)} />
      <mesh geometry={nodes.mesh_0_18.geometry} material={getClonedMaterial(materials.Material32)} />
      <mesh geometry={nodes.mesh_0_19.geometry} material={getClonedMaterial(materials.Material31)} />
      <mesh geometry={nodes.mesh_0_20.geometry} material={getClonedMaterial(materials.Material42)} />
      <mesh geometry={nodes.mesh_0_21.geometry} material={getClonedMaterial(materials.Material39)} />
      <mesh geometry={nodes.mesh_0_22.geometry} material={getClonedMaterial(materials.Material38)} />
      <mesh geometry={nodes.mesh_0_23.geometry} material={getClonedMaterial(materials.Material45)} />
      <mesh geometry={nodes.mesh_0_24.geometry} material={getClonedMaterial(materials.Material46)} />
      <mesh geometry={nodes.mesh_0_25.geometry} material={getClonedMaterial(materials.Material43)} />
      <mesh geometry={nodes.mesh_0_26.geometry} material={getClonedMaterial(materials.Material44)} />
      <mesh geometry={nodes.mesh_0_27.geometry} material={getClonedMaterial(materials.Material47)} />
      <mesh geometry={nodes.mesh_0_28.geometry} material={getClonedMaterial(materials.Material40)} />
      <mesh geometry={nodes.mesh_0_29.geometry} material={getClonedMaterial(materials.Material41)} />
      <mesh geometry={nodes.mesh_0_32.geometry} material={getClonedMaterial(materials.Material33)} />
      <mesh geometry={nodes.mesh_0_33.geometry} material={getClonedMaterial(materials.Material23)} />
      <mesh geometry={nodes.mesh_0_34.geometry} material={getClonedMaterial(materials.Material30)} />
      <mesh geometry={nodes.mesh_0_35.geometry} material={getClonedMaterial(materials.Material24)} />
      <mesh geometry={nodes.mesh_0_36.geometry} material={getClonedMaterial(materials.Material19)} />
      <mesh geometry={nodes.mesh_0_37.geometry} material={getClonedMaterial(materials.Material29)} />
      <mesh geometry={nodes.mesh_0_38.geometry} material={getClonedMaterial(materials['default material'])} />
      <mesh geometry={nodes.mesh_0_39.geometry} material={getClonedMaterial(materials.Material26)} />
      <mesh geometry={nodes.mesh_0_40.geometry} material={getClonedMaterial(materials.Material20)} />
    </group>
  )
}

useGLTF.preload('public/models/nbu/nbu.gltf')

export default Nbu
