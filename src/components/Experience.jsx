"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef, useState, useEffect } from "react";
import {
  CameraControls,
  ContactShadows,
  Environment,
  Html,
  PerformanceMonitor,
  AdaptiveDpr,
  Preload,
  BakeShadows,
  KeyboardControls,
  useKeyboardControls
} from "@react-three/drei";
import { Model } from "./Model";
import { InteriorModel } from "./Casa_opt_final";
import { ViewpointsOverlay } from "./ViewpointsOverlay";
import { DebugOverlay } from "./DebugOverlay";
import { viewpoints } from "../config/viewpoints";

// Inner component to handle keyboard logic to avoid re-rendering the whole Canvas
function KeyboardLogic({ controlsRef }) {
  const [sub, get] = useKeyboardControls();

  useFrame((state, delta) => {
    if (!controlsRef.current) return;

    // Check keys
    const { forward, backward, left, right } = get();
    const speed = 5 * delta; // Adjust speed as needed

    if (forward) controlsRef.current.forward(speed, true);
    if (backward) controlsRef.current.forward(-speed, true);
    if (right) controlsRef.current.truck(speed, 0, true);
    if (left) controlsRef.current.truck(-speed, 0, true);
  });

  return null;
}

export default function Experience() {
  const controlsRef = useRef();
  const [view, setView] = useState("exterior"); // "exterior" | "interior"
  const [dpr, setDpr] = useState(1.5);
  const [debugMode, setDebugMode] = useState(false);

  // Keyboard map
  const keyboardMap = [
    { name: "forward", keys: ["ArrowUp", "w", "W"] },
    { name: "backward", keys: ["ArrowDown", "s", "S"] },
    { name: "left", keys: ["ArrowLeft", "a", "A"] },
    { name: "right", keys: ["ArrowRight", "d", "D"] },
  ];

  const handleTransition = async (targetViewData) => {
    if (!controlsRef.current) return;
    await controlsRef.current.setLookAt(
      ...targetViewData.position,
      ...targetViewData.target,
      true
    );
    setView(targetViewData.view);
  };

  const handleEnterRoom = () => {
    // Find the default interior start point (e.g., "Entrada")
    const entryPoint = viewpoints.find((vp) => vp.name === "Entrada");
    if (entryPoint) {
      handleTransition(entryPoint);
    }
  };

  const handleExitRoom = () => {
    // When exiting, go to a nice overview or the door
    const exitPoint = viewpoints.find((vp) => vp.name === "Exterior");
    if (exitPoint) handleTransition(exitPoint);
    else {
      controlsRef.current?.setLookAt(12, 10, 12, 0, 0, 0, true);
      setView("exterior");
    }
  };

  const handlePointClick = (point) => {
    if (view === "interior" && controlsRef.current) {
      controlsRef.current.moveTo(point.x, 1.6, point.z, true);
    }
  };

  return (
    <div className="w-full h-screen bg-neutral-950">
      <KeyboardControls map={keyboardMap}>
        {/* UI Layer */}
        <div className="absolute top-4 left-4 z-50 flex gap-2">
          <button
            onClick={() => setDebugMode(!debugMode)}
            className={`px-3 py-1 rounded text-xs font-mono border ${debugMode ? 'bg-green-500/20 text-green-400 border-green-500' : 'bg-black/50 text-white/50 border-white/10'}`}
          >
            {debugMode ? "DEBUG: ON" : "DEBUG: OFF"}
          </button>
        </div>

        {view === "interior" && (
          <>
            <ViewpointsOverlay
              currentView={view}
              onSelectPoint={handleTransition}
            />
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 bg-black/50 backdrop-blur-md text-white px-6 py-3 rounded-xl border border-white/10 text-sm font-mono pointer-events-none">
              USA Click / WASD PARA MOVERTE
            </div>
            <button
              onClick={handleExitRoom}
              className="absolute top-10 right-10 z-20 bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-neutral-200 transition-all shadow-xl"
            >
              SALIR
            </button>
          </>
        )}



        <Canvas
          shadows
          dpr={dpr}
          gl={{
            antialias: false,
            powerPreference: "high-performance",
            stencil: false,
            depth: true,
          }}
          camera={{ position: [12, 10, 12], fov: 45 }}
        >
          <PerformanceMonitor
            onIncline={() => setDpr(1.5)}
            onDecline={() => setDpr(0.8)}
          />

          <Suspense
            fallback={
              <Html center>
                <div className="text-white font-mono animate-pulse">
                  CARGANDO 3D...
                </div>
              </Html>
            }
          >
            <Environment preset="city" />

            {/* Models */}
            <group visible={view === "exterior"}>
              <Model url="/models/casa_final.glb" />
              <Html position={[0, 1.2, 4]} center transform distanceFactor={5} zIndexRange={[100, 0]}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEnterRoom();
                  }}
                  className="bg-blue-600/90 hover:bg-blue-500 text-white px-6 py-2 rounded-full font-bold shadow-2xl transition-all border-2 border-white/20 hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2 pointer-events-auto"
                >
                  <span>ENTRAR</span>
                </button>
              </Html>
            </group>

            <group visible={view === "interior"}>
              <InteriorModel onPointClick={handlePointClick} />
            </group>

            {/* Controls & Helpers */}
            <KeyboardLogic controlsRef={controlsRef} />

            {/* Debug Overlay lives inside Canvas to access useThree, or we use a wrapper. 
                Wait, DebugOverlay IS a component I prepared that uses useThree. 
                So it must be inside Canvas. */}
            <DebugOverlay enabled={debugMode} />

            <ContactShadows
              position={[0, -0.01, 0]}
              opacity={0.4}
              scale={20}
              blur={2}
              far={4.5}
              resolution={512}
              frames={1}
            />

            <CameraControls
              ref={controlsRef}
              minDistance={0.1} // Relaxed limit
              maxDistance={100} // Relaxed limit
              maxPolarAngle={Math.PI / 1.8}
              smoothTime={0.4}
              truckSpeed={1}
              dollySpeed={1}
            />

            <AdaptiveDpr pixelated />
            <BakeShadows />
            <Preload all />
          </Suspense>
        </Canvas>
      </KeyboardControls>
    </div>
  );
}
