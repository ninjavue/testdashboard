import React from 'react'
import { useGLTF } from '@react-three/drei'

const Hilton = ({ opacity = 1, ...props }) => {
  const { nodes, materials } = useGLTF('public/models/hilton/hilton.glb')

  // Materialni klonlash va opacity qo‘shish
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
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh
          key={i}
          geometry={nodes[`tripo_part_${i}`].geometry}
          material={getClonedMaterial(nodes[`tripo_part_${i}`].material)}
        />
      ))}
      {/* <mesh geometry={nodes.tripo_part_5.geometry} material={getClonedMaterial(nodes.tripo_part_5.material)} /> */}
    </group>
  )
}

useGLTF.preload('public/models/hilton/hilton.glb')

export default Hilton
