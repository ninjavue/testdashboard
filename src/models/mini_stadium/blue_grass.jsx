import React from 'react'
import { useGLTF } from '@react-three/drei'

const BlueGrass = ({ opacity = 1, ...props }) => {
  const { nodes, materials } = useGLTF('public/models/mini_stadium/bluescene.gltf')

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
        <group position={[14.514, 35.66, 22.679]} rotation={[-Math.PI / 2, 0, 0]} scale={100}>
          <mesh geometry={nodes.Post__Black_0.geometry} material={getClonedMaterial(materials.Black)} />
          <mesh geometry={nodes.Post__Black_0_1.geometry} material={getClonedMaterial(materials.Black)} />
          {/* <mesh geometry={nodes.Post_Glasss_0.geometry} material={getClonedMaterial(materials.Glasss)} /> */}
          <mesh geometry={nodes.MiniStadion008_CRNstoq_0.geometry} material={getClonedMaterial(materials['CRN.stoq'])} />
          <mesh geometry={nodes.MiniStadion001_Grass_0.geometry} material={getClonedMaterial(materials.Grass)} />
          <mesh geometry={nodes.MiniStadion007_StoneTile_0.geometry} material={getClonedMaterial(materials.StoneTile)} />
          <mesh geometry={nodes.MiniStadion006_CRNsetka1_0.geometry} material={getClonedMaterial(materials['CRN.setka1'])} />
          <mesh geometry={nodes.MiniStadion006_CRNsetka1_0_1.geometry} material={getClonedMaterial(materials['CRN.setka1'])} />
          <mesh geometry={nodes.MiniStadion006_CRNsetka1_0_2.geometry} material={getClonedMaterial(materials['CRN.setka1'])} />
          <mesh geometry={nodes.MiniStadion006_CRNsetka1_0_3.geometry} material={getClonedMaterial(materials['CRN.setka1'])} />
          <mesh geometry={nodes.MiniStadion006_CRNsetka1_0_4.geometry} material={getClonedMaterial(materials['CRN.setka1'])} />
          <mesh geometry={nodes.MiniStadion006_CRNsetka1_0_5.geometry} material={getClonedMaterial(materials['CRN.setka1'])} />
          <mesh geometry={nodes['MiniStadion005_CRNMaterial_#1737_0'].geometry} material={getClonedMaterial(materials['CRN.Material_1737'])} />
          <mesh geometry={nodes.MiniStadion004_CRNsetka1_0.geometry} material={getClonedMaterial(materials['CRN.setka1'])} />
          <mesh geometry={nodes['MiniStadion003_CRNMaterial_#1737_0'].geometry} material={getClonedMaterial(materials['CRN.Material_1737'])} />
          <mesh geometry={nodes.MiniStadion002__White_0.geometry} material={getClonedMaterial(materials.White)} />
          <mesh geometry={nodes.MiniStadion002__White_0_1.geometry} material={getClonedMaterial(materials.White)} />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('public/models/mini_stadium/bluescene.gltf')

export default BlueGrass
