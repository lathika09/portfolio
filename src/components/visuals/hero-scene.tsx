"use client";

import { Component, useRef, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { Group, Mesh } from "three";

import { useTheme } from "@/components/layout/theme-provider";

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function ArchitecturalSculpture({
  reducedMotion,
  isLight,
}: {
  reducedMotion: boolean;
  isLight: boolean;
}) {
  const rootRef = useRef<Group>(null);
  const coreRef = useRef<Mesh>(null);
  const shellRef = useRef<Mesh>(null);
  const ringOneRef = useRef<Mesh>(null);
  const ringTwoRef = useRef<Mesh>(null);
  const { pointer } = useThree();

  const palette = isLight
    ? {
        coreColor: "#EEF1F8",
        coreEmissive: "#6D28D9",
        emissiveIntensity: 0.14,
        wireColor: "#2563EB",
        wireOpacity: 0.36,
        ringOne: "#6D28D9",
        ringTwo: "#059669",
        nodeA: "#059669",
        nodeB: "#2563EB",
        nodeC: "#6D28D9",
      }
    : {
        coreColor: "#151B29",
        coreEmissive: "#7C3AED",
        emissiveIntensity: 0.32,
        wireColor: "#3B82F6",
        wireOpacity: 0.36,
        ringOne: "#7C3AED",
        ringTwo: "#3FFFA3",
        nodeA: "#3FFFA3",
        nodeB: "#3B82F6",
        nodeC: "#7C3AED",
      };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const targetX = reducedMotion ? 0 : pointer.y * 0.28;
      const targetY = reducedMotion ? 0 : pointer.x * 0.34;
      rootRef.current.rotation.x +=
        (targetX - rootRef.current.rotation.x) * 0.06;
      rootRef.current.rotation.y +=
        (targetY - rootRef.current.rotation.y) * 0.06;
      if (!reducedMotion) {
        rootRef.current.position.y = Math.sin(t * 0.72) * 0.1;
      }
    }

    if (!reducedMotion) {
      if (coreRef.current) {
        coreRef.current.rotation.y += dt * 0.28;
        coreRef.current.rotation.x += dt * 0.14;
      }
      if (shellRef.current) {
        shellRef.current.rotation.y -= dt * 0.12;
        shellRef.current.rotation.z += dt * 0.08;
      }
      if (ringOneRef.current) {
        ringOneRef.current.rotation.z += dt * 0.18;
      }
      if (ringTwoRef.current) {
        ringTwoRef.current.rotation.x -= dt * 0.15;
      }
    }
  });

  return (
    <group ref={rootRef} scale={1.12}>
      <mesh ref={coreRef}>
        <octahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial
          color={palette.coreColor}
          emissive={palette.coreEmissive}
          emissiveIntensity={palette.emissiveIntensity}
          metalness={isLight ? 0.35 : 0.85}
          roughness={isLight ? 0.3 : 0.22}
          flatShading
        />
      </mesh>

      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial
          color={palette.wireColor}
          wireframe
          transparent
          opacity={palette.wireOpacity}
        />
      </mesh>

      <mesh ref={ringOneRef} rotation={[Math.PI / 2.6, 0.35, 0]}>
        <torusGeometry args={[2.08, 0.013, 16, 128]} />
        <meshBasicMaterial color={palette.ringOne} transparent opacity={0.78} />
      </mesh>

      <mesh ref={ringTwoRef} rotation={[Math.PI / 3.2, -0.7, 0.45]}>
        <torusGeometry args={[2.42, 0.009, 12, 128]} />
        <meshBasicMaterial color={palette.ringTwo} transparent opacity={0.55} />
      </mesh>

      <mesh position={[2.08, 0.18, 0.2]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color={palette.nodeA} />
      </mesh>
      <mesh position={[-1.55, -0.95, 0.6]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color={palette.nodeB} />
      </mesh>
      <mesh position={[0.45, 1.5, -0.8]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color={palette.nodeC} />
      </mesh>
    </group>
  );
}

function StaticGeometricFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex size-64 items-center justify-center sm:size-80">
        <div className="absolute inset-0 rounded-full border border-primary/35" />
        <div className="absolute inset-7 rotate-12 rounded-full border border-highlight/30" />
        <div className="absolute inset-14 rotate-45 rounded-2xl border border-accent/45 bg-card/60" />
        <div className="size-16 rotate-45 rounded-lg border border-highlight/60 bg-primary/20" />
      </div>
    </div>
  );
}

export function HeroScene({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  return (
    <SceneErrorBoundary fallback={<StaticGeometricFallback />}>
      <div aria-hidden="true" className="relative h-full w-full">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          className="h-full w-full"
        >
          <ambientLight intensity={isLight ? 0.9 : 0.48} />
          <directionalLight
            position={[4, 4, 5]}
            intensity={isLight ? 1.5 : 1.85}
            color={isLight ? "#2563EB" : "#3B82F6"}
          />
          <directionalLight
            position={[-4, -2, 3]}
            intensity={isLight ? 1.15 : 1.45}
            color={isLight ? "#6D28D9" : "#7C3AED"}
          />
          <pointLight
            position={[0, 3, 2]}
            intensity={isLight ? 0.85 : 1.2}
            color={isLight ? "#059669" : "#3FFFA3"}
            distance={8}
          />
          <ArchitecturalSculpture
            reducedMotion={reducedMotion}
            isLight={isLight}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
