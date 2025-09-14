import React, { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'

const UzbekistanHotel = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  opacity = 1,
  ...props
}) => {
  const { nodes, materials } = useGLTF('public/models/uzbekistan_hotel/Uzbekistan.gltf')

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
      <mesh geometry={nodes.mesh_0.geometry} material={clonedMaterials.Material3} />
      <mesh geometry={nodes.mesh_0_1.geometry} material={clonedMaterials.Material1} />
      <mesh geometry={nodes.mesh_0_2.geometry} material={clonedMaterials.Asphalt_New} />
      <mesh geometry={nodes.mesh_0_3.geometry} material={clonedMaterials['default material']} />
      <mesh geometry={nodes.mesh_0_4.geometry} material={clonedMaterials.Material2} />
      <mesh geometry={nodes.mesh_0_5.geometry} material={clonedMaterials.Material6} />
      {/* <mesh geometry={nodes.mesh_0_6.geometry} material={clonedMaterials['Google Earth Snapshot1']} /> */}
      <mesh geometry={nodes.mesh_0_7.geometry} material={clonedMaterials.Beige} />
      <mesh geometry={nodes.mesh_0_8.geometry} material={clonedMaterials.Material4} />
      <mesh geometry={nodes.mesh_0_9.geometry} material={clonedMaterials.Material5} />
      <mesh geometry={nodes.mesh_0_10.geometry} material={clonedMaterials.Material8} />
      <mesh geometry={nodes.mesh_0_11.geometry} material={clonedMaterials.Buff} />
      <mesh geometry={nodes.mesh_0_12.geometry} material={clonedMaterials.Redwood} />
      <mesh geometry={nodes.mesh_0_13.geometry} material={clonedMaterials.Gold} />
    </group>
  )
}

useGLTF.preload('public/models/uzbekistan_hotel/Uzbekistan.gltf')

export default UzbekistanHotel
