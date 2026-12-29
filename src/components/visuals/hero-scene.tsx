"use client";

import { Component, useRef, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { Group, Mesh } from "three";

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

function ArchitecturalSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const rootRef = useRef<Group>(null);
  const coreRef = useRef<Mesh>(null);
  const shellRef = useRef<Mesh>(null);
  const ringOneRef = useRef<Mesh>(null);
  const ringTwoRef = useRef<Mesh>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const targetX = reducedMotion ? 0 : pointer.y * 0.22;
      const targetY = reducedMotion ? 0 : pointer.x * 0.28;
      rootRef.current.rotation.x +=
        (targetX - rootRef.current.rotation.x) * 0.05;
      rootRef.current.rotation.y +=
        (targetY - rootRef.current.rotation.y) * 0.05;
      if (!reducedMotion) {
        rootRef.current.position.y = Math.sin(t * 0.7) * 0.1;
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
      {/* Faceted metallic-dark inner core */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial
          color="#151B29"
          emissive="#7C3AED"
          emissiveIntensity={0.28}
          metalness={0.85}
          roughness={0.22}
          flatShading
        />
      </mesh>

      {/* Precision wireframe geodesic shell */}
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial
          color="#3B82F6"
          wireframe
          transparent
          opacity={0.34}
        />
      </mesh>

      {/* Primary orbital ring (Violet) */}
      <mesh ref={ringOneRef} rotation={[Math.PI / 2.6, 0.35, 0]}>
        <torusGeometry args={[2.08, 0.012, 16, 128]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.75} />
      </mesh>

      {/* Secondary precision ring (Mint accent) */}
      <mesh ref={ringTwoRef} rotation={[Math.PI / 3.2, -0.7, 0.45]}>
        <torusGeometry args={[2.42, 0.008, 12, 128]} />
        <meshBasicMaterial color="#3FFFA3" transparent opacity={0.48} />
      </mesh>

      {/* Small orbital node markers */}
      <mesh position={[2.08, 0.18, 0.2]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color="#3FFFA3" />
      </mesh>
      <mesh position={[-1.55, -0.95, 0.6]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color="#3B82F6" />
      </mesh>
      <mesh position={[0.45, 1.5, -0.8]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#7C3AED" />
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
        <div className="absolute inset-14 rotate-45 rounded-2xl border border-accent/45 bg-card/40" />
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
          <ambientLight intensity={0.45} />
          <directionalLight
            position={[4, 4, 5]}
            intensity={1.8}
            color="#3B82F6"
          />
          <directionalLight
            position={[-4, -2, 3]}
            intensity={1.4}
            color="#7C3AED"
          />
          <pointLight
            position={[0, 3, 2]}
            intensity={1.2}
            color="#3FFFA3"
            distance={8}
          />
          <ArchitecturalSculpture reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
