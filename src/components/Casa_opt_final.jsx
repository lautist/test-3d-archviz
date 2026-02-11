"use client";
import React from 'react'
import { useGLTF } from '@react-three/drei'

export function InteriorModel(props) {
  const { nodes, materials, scene } = useGLTF('/models/casa_opt_final-transformed.glb')

  // Debug: Log available nodes to help identify the correct names
  if (!nodes.pPlane1) {
    console.warn("InteriorModel: 'pPlane1' node not found. Falling back to full scene. Available nodes:", Object.keys(nodes));
    return (
      <primitive
        object={scene}
        {...props}
        onClick={(e) => {
          e.stopPropagation();
          if (props.onPointClick) props.onPointClick(e.point);
        }}
      />
    );
  }

  return (
    <group {...props} dispose={null}>
      {/* Malla del suelo con detección de clic para movimiento */}
      <mesh
        geometry={nodes.pPlane1.geometry}
        material={materials.lambert2}
        receiveShadow
        onClick={(e) => {
          e.stopPropagation();
          if (props.onPointClick) props.onPointClick(e.point);
        }}
      />
      {/* Resto de mallas optimizadas */}
      <mesh geometry={nodes.pCube1?.geometry} material={materials.lambert2} castShadow receiveShadow />
      <mesh geometry={nodes.pCube2?.geometry} material={materials.lambert2} castShadow receiveShadow />
      <mesh castShadow receiveShadow geometry={nodes.Object_4?.geometry} material={materials['Material.006']} position={[0, 1.493, 1.208]} scale={[3.503, 4.205, 3.474]} />
      <mesh castShadow receiveShadow geometry={nodes.Object_5?.geometry} material={materials.PaletteMaterial001} position={[1.393, 1.038, 1.673]} scale={[2.844, 3.414, 2.82]} />
      <mesh castShadow receiveShadow geometry={nodes.Object_7?.geometry} material={materials.Cuero} position={[0, 0.523, -0.743]} scale={0.892} />
      <mesh castShadow receiveShadow geometry={nodes.Object_10?.geometry} material={materials.PaletteMaterial002} position={[1.229, 1.038, 2.555]} scale={2.033} />
      <mesh castShadow receiveShadow geometry={nodes.Object_14?.geometry} material={materials.Mueble} position={[0, 0.277, 3.555]} scale={[0.855, 0.691, 0.85]} />
      <mesh castShadow receiveShadow geometry={nodes.Object_21?.geometry} material={materials.PaletteMaterial003} position={[2.949, 1.052, 2.077]} rotation={[0, -0.203, 0]} scale={[2.496, 2.997, 2.476]} />
      <mesh castShadow receiveShadow geometry={nodes.Object_29?.geometry} material={materials['Material.010']} position={[-3.249, 1.311, 0.291]} scale={[4.969, 78.009, 1.817]} />
    </group>
  )
}

useGLTF.preload('/models/casa_opt_final-transformed.glb')