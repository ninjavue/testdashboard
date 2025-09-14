import React from 'react'
import { useGLTF } from '@react-three/drei'

const NestOne = ({ opacity = 1, ...props }) => {
  const { nodes, materials } = useGLTF('/public/models/nest_one/scene.gltf')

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
        <group position={[-53.682, 248.637, -511.011]} rotation={[Math.PI, 0, -Math.PI]}>
          <mesh geometry={nodes.Cube_2__0.geometry} material={getClonedMaterial(materials.Cube_2__0)} />
          <mesh geometry={nodes.Cube_2_sabizi_rang_0.geometry} material={getClonedMaterial(materials.sabizi_rang)} />
        </group>
        <group position={[-67.59, 365.49, 494.48]} rotation={[0, 0, -Math.PI]} scale={[-1, 0.023, 0.752]}>
          {[
            'qavat_10__0','qavat_9__0','qavat_8__0','qavat_7__0','qavat_6__0',
            'qavat_5__0','qavat_4__0','qavat_3__0','qavat_2__0','qavat_1__0','qavat__0'
          ].map((name, i) => (
            <mesh
              key={i}
              geometry={nodes[name].geometry}
              material={getClonedMaterial(materials.Cube_2__0)}
              position={nodes[name].position}
            />
          ))}
        </group>
        <group position={[-95.252, 306.947, 479.738]}>
          <group position={[-41.571, 58.31, 66.149]} scale={[1.67, 1, 1.202]}>
            <mesh geometry={nodes.Cube__0.geometry} material={getClonedMaterial(materials.Cube_2__0)} />
            <mesh geometry={nodes.Cube_sabizi_rang_0.geometry} material={getClonedMaterial(materials.sabizi_rang)} />
          </group>
          <group position={[41.571, -58.31, -66.149]}>
            <mesh geometry={nodes.Cube_1__0.geometry} material={getClonedMaterial(materials.Cube_2__0)} />
            <mesh geometry={nodes.Cube_1_sabizi_rang_0.geometry} material={getClonedMaterial(materials.sabizi_rang)} />
          </group>
        </group>
        <group position={[0, 500, 0]}>
          <mesh geometry={nodes.__NEST_ONE__asasiy_bino__0.geometry} material={getClonedMaterial(materials.Cube_2__0)} />
          <mesh geometry={nodes.__NEST_ONE__asasiy_bino_sabizi_rang_0.geometry} material={getClonedMaterial(materials.sabizi_rang)} />
        </group>
        <mesh geometry={nodes.Cone__0.geometry} material={getClonedMaterial(materials.Cube_2__0)} position={[6.718, 1357.53, -18.881]} />
      </group>
    </group>
  )
}

useGLTF.preload('/public/models/nest_one/scene.gltf')

export default NestOne
