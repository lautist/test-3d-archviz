"use client";
import { useState, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

export function DebugOverlay({ enabled }) {
    const [hoverPoint, setHoverPoint] = useState(null);
    const [copied, setCopied] = useState(false);
    const { camera, scene, raycaster, pointer } = useThree();

    useFrame(() => {
        if (!enabled) return;

        // Standard Raycasting
        raycaster.setFromCamera(pointer, camera);
        const intersects = raycaster.intersectObjects(scene.children, true);

        if (intersects.length > 0) {
            // Find the first walkable/visible mesh
            const hit = intersects.find((i) => i.object.visible);
            if (hit) {
                setHoverPoint(hit.point);
            }
        } else {
            setHoverPoint(null);
        }
    });

    const handleCopy = () => {
        if (hoverPoint) {
            const coordString = `[${hoverPoint.x.toFixed(2)}, ${hoverPoint.y.toFixed(2)}, ${hoverPoint.z.toFixed(2)}]`;
            navigator.clipboard.writeText(coordString);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (!enabled || !hoverPoint) return null;

    return (
        <Html center position={[hoverPoint.x, hoverPoint.y, hoverPoint.z]} zIndexRange={[100, 0]}>
            <div className="bg-black/90 text-green-400 font-mono text-xs px-3 py-2 rounded-lg border border-green-500/50 flex flex-col gap-1 shadow-xl backdrop-blur-sm min-w-[120px]">
                <div className="flex justify-between items-center border-b border-green-500/30 pb-1 mb-1">
                    <span className="font-bold">COORDS</span>
                </div>
                <span>X: {hoverPoint.x.toFixed(3)}</span>
                <span>Y: {hoverPoint.y.toFixed(3)}</span>
                <span>Z: {hoverPoint.z.toFixed(3)}</span>
                <button
                    onClick={handleCopy}
                    className="mt-1 w-full bg-green-500/20 hover:bg-green-500/40 text-green-300 py-1 rounded transition-colors text-center uppercase tracking-wider text-[10px]"
                >
                    {copied ? "COPIADO" : "COPIAR"}
                </button>
            </div>
        </Html>
    );
}
