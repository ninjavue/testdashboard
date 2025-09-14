import React from 'react'
import { useGLTF } from '@react-three/drei'

const ModernHouse = ({ opacity = 1, ...props }) => {
  const { nodes, materials } = useGLTF('/public/models/modern_house/scene.gltf')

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
      <group scale={0.025}>
        <group position={[-8.328, 1653.543, -9.727]} rotation={[-Math.PI / 2, 0, -Math.PI]}>
          <mesh geometry={nodes['Line016_Material_#14_0'].geometry} material={getClonedMaterial(materials.Material_14)} />
          <mesh geometry={nodes['Line016_Material_#14_0_1'].geometry} material={getClonedMaterial(materials.Material_14)} />
          <mesh geometry={nodes['Line016_Material_#14_0_2'].geometry} material={getClonedMaterial(materials.Material_14)} />
        </group>
        <mesh geometry={nodes['Shape_Material_#0_0'].geometry} material={getClonedMaterial(materials.Material_0)} position={[99.946, -78.74, -251.353]} rotation={[-Math.PI / 2, 0, -Math.PI]} />
        <mesh geometry={nodes['Box334_Material_#3_0'].geometry} material={getClonedMaterial(materials.Material_3)} position={[-136.274, 1692.913, -251.852]} rotation={[-Math.PI / 2, 0, -Math.PI]} />
        <mesh geometry={nodes['Line020_Material_#11_0'].geometry} material={getClonedMaterial(materials.Material_11)} position={[-7.923, 236.22, -9.671]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Box388_Material_#2_0'].geometry} material={getClonedMaterial(materials.Material_2)} position={[-339.623, -118.11, 250.284]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} />
        <mesh geometry={nodes['Line202_Material_#13_0'].geometry} material={getClonedMaterial(materials.Material_13)} position={[-259.224, 1665.354, 215.352]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Line206_Material_#4_0'].geometry} material={getClonedMaterial(materials.Material_4)} position={[206.407, 1663.907, 224.783]} rotation={[-Math.PI / 2, 0, -Math.PI]} />
        <mesh geometry={nodes['Line207_Material_#13_0'].geometry} material={getClonedMaterial(materials.Material_13)} position={[242.549, 1665.354, -234.684]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Line210_Material_#13_0'].geometry} material={getClonedMaterial(materials.Material_13)} position={[-245.207, 1665.354, -248.773]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Line212_Material_#13_0'].geometry} material={getClonedMaterial(materials.Material_13)} position={[242.549, 1653.543, -234.684]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Line213_Material_#11_0'].geometry} material={getClonedMaterial(materials.Material_11)} position={[-23.396, 1771.65, -22.684]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Box581_Material_#5_0'].geometry} material={getClonedMaterial(materials.Material_5)} position={[-13.554, 1535.433, 237.058]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} />
        <mesh geometry={nodes['Box588_Material_#8_0'].geometry} material={getClonedMaterial(materials.Material_8)} position={[-169.513, -122.297, -276.474]} rotation={[-Math.PI, 0, -Math.PI]} />
        <mesh geometry={nodes['Box605_Material_#6_0'].geometry} material={getClonedMaterial(materials.Material_6)} position={[299.028, 1198.119, -154.008]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} />
        <mesh geometry={nodes['Line215_Material_#7_0'].geometry} material={getClonedMaterial(materials.Material_7)} position={[226.631, 1791.546, 210.955]} rotation={[-Math.PI / 2, 0, -Math.PI]} />
        <mesh geometry={nodes['Box620_Material_#9_0'].geometry} material={getClonedMaterial(materials.Material_9)} position={[-25.651, -118.11, 8.599]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Line216_Material_#9_0'].geometry} material={getClonedMaterial(materials.Material_9)} position={[0.609, -107.844, -22.664]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Line218_Material_#9_0'].geometry} material={getClonedMaterial(materials.Material_9)} position={[-135.113, -145.648, -222.6]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Line219_Material_#9_0'].geometry} material={getClonedMaterial(materials.Material_9)} position={[148.582, -145.648, -213.962]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Line224_Material_#10_0'].geometry} material={getClonedMaterial(materials.Material_10)} position={[-180.546, -145.648, 195.074]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Line239_Material_#11_0'].geometry} material={getClonedMaterial(materials.Material_11)} position={[345.356, -145.648, -284.658]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Box1228_Material_#12_0'].geometry} material={getClonedMaterial(materials.Material_12)} position={[-432.266, 0, -12.203]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Box1229_Material_#15_0'].geometry} material={getClonedMaterial(materials.Material_15)} position={[-407.073, -237.942, 29.267]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={nodes['Box1230_15_-_Glossy_Plastic_0'].geometry} material={getClonedMaterial(materials['15_-_Glossy_Plastic'])} position={[-407.073, -260.069, 29.267]} rotation={[-Math.PI / 2, 0, 0]} />
      </group>
    </group>
  )
}

useGLTF.preload('/public/models/modern_house/scene.gltf')

export default ModernHouse
