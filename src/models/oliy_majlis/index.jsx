import React from 'react'
import { useGLTF } from '@react-three/drei'

const OliyMajlis = ({ opacity = 1, ...props }) => {
  const { nodes, materials } = useGLTF('public/models/oliy_majlis/scene.gltf')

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
      <group position={[0, 12.434, 0]} scale={[64.994, 23.367, 64.994]}>
        <group position={[0, -0.437, 0]} scale={[0.015, 0.043, 0.015]}>
          <mesh geometry={nodes.Object_7.geometry} material={getClonedMaterial(materials.Ramka)} />
          <mesh geometry={nodes.Object_8.geometry} material={getClonedMaterial(materials.Yellov_Glass)} />
        </group>
        <group position={[0, -0.532, 0]} scale={[0.015, 0.043, 0.015]}>
          <mesh geometry={nodes.Object_10.geometry} material={getClonedMaterial(materials['Material.004'])} />
          <mesh geometry={nodes.Object_11.geometry} material={getClonedMaterial(materials['Material.005'])} />
        </group>
        <group position={[0, -0.532, 0]} scale={[0.015, 0.043, 0.015]}>
          <mesh geometry={nodes.Object_13.geometry} material={getClonedMaterial(materials.marble_marquina_black)} />
          <mesh geometry={nodes.Object_14.geometry} material={getClonedMaterial(materials['Material.009'])} />
        </group>
        <group position={[0, -0.532, 0]} scale={[0.015, 0.043, 0.015]}>
          <mesh geometry={nodes.Object_16.geometry} material={getClonedMaterial(materials.surface_01)} />
          <mesh geometry={nodes.Object_17.geometry} material={getClonedMaterial(materials.surface_01)} />
        </group>
        <group position={[0, 1.028, 0]} scale={[0.063, 0.053, 0.063]}>
          <mesh geometry={nodes.Object_21.geometry} material={getClonedMaterial(materials['Material.011'])} />
          <mesh geometry={nodes.Object_22.geometry} material={getClonedMaterial(materials['Material.013'])} />
        </group>
        <group position={[0, -0.532, 0]} scale={[0.015, 0.043, 0.015]}>
          <mesh geometry={nodes.Object_30.geometry} material={getClonedMaterial(materials.marble_marquina_black)} />
          <mesh geometry={nodes.Object_31.geometry} material={getClonedMaterial(materials.surface_01)} />
        </group>
        <mesh geometry={nodes.Object_5.geometry} material={getClonedMaterial(materials['Material.002'])} position={[0.846, 0.327, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[0.108, 0.039, 0.039]} />
        <mesh geometry={nodes.Object_19.geometry} material={getClonedMaterial(materials['Material.012'])} position={[0, 1.028, 0.003]} scale={[0.063, 0.053, 0.063]} />
        <mesh geometry={nodes.Object_24.geometry} material={getClonedMaterial(materials['Material.001'])} position={[0, -0.149, 0]} scale={[0.414, 1.152, 0.414]} />
        <mesh geometry={nodes.Object_26.geometry} material={getClonedMaterial(materials['Material.003'])} position={[0.84, 0.29, 0.367]} rotation={[Math.PI / 2, 0, -Math.PI / 2]} scale={[0.068, 0.097, 0.27]} />
        <mesh geometry={nodes.Object_28.geometry} material={getClonedMaterial(materials['Material.003'])} position={[0.84, 0.29, -0.156]} rotation={[Math.PI / 2, 0, -Math.PI / 2]} scale={[0.068, 0.097, 0.27]} />
      </group>
    </group>
  )
}

useGLTF.preload('public/models/oliy_majlis/scene.gltf')

export default OliyMajlis
