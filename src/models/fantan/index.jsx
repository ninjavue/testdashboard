import React from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'

const Fantan = ({ opacity = 1, ...props }) => {
  const group = React.useRef()
  const { nodes, materials, animations } = useGLTF('public/models/fantan/scene.gltf')
  const { actions } = useAnimations(animations, group)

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
    <group ref={group} {...props} dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group name="be8a82214d264a0484d09f93976b8efbabccleanermaterialmergergles">
            <group name="Object_2" rotation={[Math.PI / 2, 0, 0]}>
              <group name="Object_3">
                <group name="Object_4" position={[0, 501.709, 5.931]}>
                  <group name="MorphMainGroup">
                    <mesh 
                      name="fShape" 
                      geometry={nodes.fShape.geometry} 
                      material={getClonedMaterial(materials.fShape)} 
                      morphTargetDictionary={nodes.fShape.morphTargetDictionary} 
                      morphTargetInfluences={nodes.fShape.morphTargetInfluences} 
                    />
                  </group>
                </group>
                <group name="Object_7" position={[0, 117.856, -6]}>
                  <group name="MorphMainGroup_1">
                    <mesh 
                      name="h_1Shape" 
                      geometry={nodes.h_1Shape.geometry} 
                      material={getClonedMaterial(materials.h_1Shape)} 
                      morphTargetDictionary={nodes.h_1Shape.morphTargetDictionary} 
                      morphTargetInfluences={nodes.h_1Shape.morphTargetInfluences} 
                    />
                  </group>
                </group>
                <group name="Object_10" position={[0, 71.515, 0]}>
                  <group name="MorphMainGroup_2">
                    <mesh 
                      name="f_1Shape" 
                      geometry={nodes.f_1Shape.geometry} 
                      material={getClonedMaterial(materials.f_1Shape)} 
                      morphTargetDictionary={nodes.f_1Shape.morphTargetDictionary} 
                      morphTargetInfluences={nodes.f_1Shape.morphTargetInfluences} 
                    />
                  </group>
                </group>
                <group name="Object_13" position={[0, 330.9, 0]}>
                  <group name="MorphMainGroup_3">
                    <mesh 
                      name="f_3Shape" 
                      geometry={nodes.f_3Shape.geometry} 
                      material={getClonedMaterial(materials.f_3Shape)} 
                      morphTargetDictionary={nodes.f_3Shape.morphTargetDictionary} 
                      morphTargetInfluences={nodes.f_3Shape.morphTargetInfluences} 
                    />
                  </group>
                </group>
                <group name="Object_16" position={[0, 449.14, 0]}>
                  <group name="MorphMainGroup_4">
                    <mesh 
                      name="f_2Shape" 
                      geometry={nodes.f_2Shape.geometry} 
                      material={getClonedMaterial(materials.f_2Shape)} 
                      morphTargetDictionary={nodes.f_2Shape.morphTargetDictionary} 
                      morphTargetInfluences={nodes.f_2Shape.morphTargetInfluences} 
                    />
                  </group>
                </group>
                <group name="Object_19">
                  <group name="MorphMainGroup_5">
                    <mesh 
                      name="hShape" 
                      geometry={nodes.hShape.geometry} 
                      material={getClonedMaterial(materials.hShape)} 
                      morphTargetDictionary={nodes.hShape.morphTargetDictionary} 
                      morphTargetInfluences={nodes.hShape.morphTargetInfluences} 
                    />
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('public/models/fantan/scene.gltf')

export default Fantan
