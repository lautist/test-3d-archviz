"use client";

import React, { useEffect } from "react";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";

export function Model({ url, onPointClick, ...props }) {
  // useGLTF caches the model automatically
  const { scene } = useGLTF(url);

  useEffect(() => {
    // CRITICAL OPTIMIZATION:
    // Disable raycasting on the entire scene to avoid unnecessary calculations
    scene.traverse((obj) => {
      if (obj.isMesh) {
        obj.raycast = () => null; // Skip raycasting for most meshes
        obj.castShadow = false;
        obj.receiveShadow = false;
      }
    });

    // Re-enable raycasting only for floor-like objects to allow click navigation
    const floor =
      scene.getObjectByName("Floor") ||
      scene.getObjectByName("floor") ||
      scene.getObjectByName("Suelo") ||
      scene.getObjectByName("suelo");

    if (floor && floor.isMesh) {
      floor.raycast = THREE.Mesh.prototype.raycast;
    }

    // Cleanup: Dispose resources when model unmounts to free memory
    return () => {
      scene.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry?.dispose();
          obj.material?.dispose();
        }
      });
    };
  }, [scene]);

  return (
    <primitive
      object={scene}
      {...props}
      onClick={
        onPointClick
          ? (e) => {
              e.stopPropagation();
              onPointClick(e.point);
            }
          : undefined
      }
    />
  );
}

// Preload only the exterior model initially (interior can be lazy-loaded on demand)
useGLTF.preload("/models/casa_final.glb");