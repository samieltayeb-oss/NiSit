'use client'

import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Sphere, MeshDistortMaterial, Environment } from '@react-three/drei'
import * as THREE from 'three'

// ============================================================
// CARE NODE — Organic glowing sphere representing a care connection
// ============================================================

interface CareNodeProps {
  position: [number, number, number]
  scale?: number
  color: string
  emissiveColor: string
  speed?: number
  distort?: number
  delay?: number
}

function CareNode({
  position,
  scale = 1,
  color,
  emissiveColor,
  speed = 1,
  distort = 0.3,
  delay = 0,
}: CareNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime + delay
    meshRef.current.position.y = position[1] + Math.sin(t * speed * 0.5) * 0.12
    meshRef.current.rotation.z = Math.sin(t * 0.3) * 0.05
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <Sphere args={[1, 48, 48]}>
        <MeshDistortMaterial
          color={color}
          emissive={emissiveColor}
          emissiveIntensity={0.4}
          roughness={0.15}
          metalness={0.05}
          distort={distort}
          speed={speed}
          transparent
          opacity={0.85}
        />
      </Sphere>
    </mesh>
  )
}

// ============================================================
// CONNECTING LINE — Represents the bond between care nodes
// ============================================================

interface ConnectionProps {
  start: [number, number, number]
  end: [number, number, number]
  color?: string
  opacity?: number
}

function Connection({ start, end, color = '#c70a70', opacity = 0.15 }: ConnectionProps) {
  const mid: [number, number, number] = [
    (start[0] + end[0]) / 2,
    (start[1] + end[1]) / 2 + 0.3,
    (start[2] + end[2]) / 2,
  ]

  const curve = useMemo(() => {
    return new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...start),
      new THREE.Vector3(...mid),
      new THREE.Vector3(...end)
    )
  }, [start, mid, end])

  const points = useMemo(() => curve.getPoints(32), [curve])
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points)
    return geo
  }, [points])

  return (
    // @ts-expect-error: R3F line element uses THREE.Line not SVGLineElement
    <line geometry={geometry}>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        linewidth={1}
      />
    </line>
  )
}

// ============================================================
// AMBIENT PARTICLES — Subtle floating dots
// ============================================================

function AmbientParticles({ count = 60 }: { count?: number }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 12
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    return arr
  }, [count])

  const ref = useRef<THREE.Points>(null)

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.015
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ff8648"
        size={0.025}
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  )
}

// ============================================================
// POINTER RESPONSE — Scene reacts to mouse
// ============================================================

function SceneResponse({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null)
  const { mouse } = useThree()
  const targetRotation = useRef({ x: 0, y: 0 })

  useFrame(() => {
    if (!groupRef.current) return
    targetRotation.current.x = mouse.y * 0.08
    targetRotation.current.y = mouse.x * 0.12
    groupRef.current.rotation.x += (targetRotation.current.x - groupRef.current.rotation.x) * 0.04
    groupRef.current.rotation.y += (targetRotation.current.y - groupRef.current.rotation.y) * 0.04
  })

  return <group ref={groupRef}>{children}</group>
}

// ============================================================
// FULL CARE ECOSYSTEM SCENE
// Central concept: Children → Youth → Adult → Community → Independence
// Each node = a person, each connection = a bond of care
// ============================================================

function CareEcosystem() {
  // Positions crafted to create a meaningful composition
  const nodes: CareNodeProps[] = [
    // Central — the individual at the heart of care
    {
      position: [0, 0, 0],
      scale: 0.72,
      color: '#c70a70',
      emissiveColor: '#b50763',
      speed: 0.8,
      distort: 0.35,
      delay: 0,
    },
    // Left — Family
    {
      position: [-2.4, 0.3, -0.5],
      scale: 0.48,
      color: '#1a8460',
      emissiveColor: '#065f46',
      speed: 0.6,
      distort: 0.25,
      delay: 1.2,
    },
    // Right — Community
    {
      position: [2.5, -0.2, -0.3],
      scale: 0.52,
      color: '#0d6b4d',
      emissiveColor: '#044d37',
      speed: 0.7,
      distort: 0.28,
      delay: 2.1,
    },
    // Top — Independence
    {
      position: [0.4, 2.1, -0.8],
      scale: 0.38,
      color: '#f59e0b',
      emissiveColor: '#d97706',
      speed: 1.1,
      distort: 0.22,
      delay: 0.7,
    },
    // Bottom-left — Children/Youth
    {
      position: [-1.6, -1.7, -0.2],
      scale: 0.32,
      color: '#e46bb2',
      emissiveColor: '#c70a70',
      speed: 1.3,
      distort: 0.3,
      delay: 1.8,
    },
    // Bottom-right — Support
    {
      position: [1.8, -1.4, -0.6],
      scale: 0.28,
      color: '#3ca47e',
      emissiveColor: '#1a8460',
      speed: 0.9,
      distort: 0.2,
      delay: 3,
    },
    // Far — Caregiver
    {
      position: [-0.8, 1.5, -1.5],
      scale: 0.22,
      color: '#c70a70',
      emissiveColor: '#980451',
      speed: 1.4,
      distort: 0.18,
      delay: 2.5,
    },
  ]

  // Connections between nodes — representing care bonds
  const connections: ConnectionProps[] = [
    { start: [0, 0, 0], end: [-2.4, 0.3, -0.5], color: '#c70a70', opacity: 0.12 },
    { start: [0, 0, 0], end: [2.5, -0.2, -0.3], color: '#1a8460', opacity: 0.10 },
    { start: [0, 0, 0], end: [0.4, 2.1, -0.8], color: '#f59e0b', opacity: 0.14 },
    { start: [0, 0, 0], end: [-1.6, -1.7, -0.2], color: '#c70a70', opacity: 0.10 },
    { start: [0, 0, 0], end: [1.8, -1.4, -0.6], color: '#1a8460', opacity: 0.10 },
    { start: [-2.4, 0.3, -0.5], end: [-1.6, -1.7, -0.2], color: '#065f46', opacity: 0.08 },
    { start: [2.5, -0.2, -0.3], end: [1.8, -1.4, -0.6], color: '#065f46', opacity: 0.08 },
    { start: [0.4, 2.1, -0.8], end: [-0.8, 1.5, -1.5], color: '#c70a70', opacity: 0.10 },
  ]

  return (
    <>
      {/* Connections rendered first (behind nodes) */}
      {connections.map((conn, i) => (
        <Connection key={i} {...conn} />
      ))}

      {/* Care nodes */}
      {nodes.map((node, i) => (
        <Float
          key={i}
          speed={node.speed ?? 1}
          rotationIntensity={0.15}
          floatIntensity={0.2}
        >
          <CareNode {...node} />
        </Float>
      ))}
    </>
  )
}

// ============================================================
// EXPORTED HERO SCENE
// ============================================================

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50, near: 0.1, far: 100 }}
      dpr={[1, 1.5]} // Performance cap
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.6} color="#fff8f0" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.2}
        color="#ffffff"
      />
      <pointLight position={[-4, 3, 2]} intensity={0.8} color="#ff8648" />
      <pointLight position={[4, -2, 3]} intensity={0.6} color="#1a8460" />

      <Suspense fallback={null}>
        <SceneResponse>
          <CareEcosystem />
          <AmbientParticles count={50} />
        </SceneResponse>
        <Environment preset="city" environmentIntensity={0.3} />
      </Suspense>
    </Canvas>
  )
}

// ============================================================
// STATIC CSS FALLBACK (when WebGL unavailable)
// ============================================================

export function HeroSceneFallback() {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
      style={{
        background: 'radial-gradient(ellipse at 60% 40%, rgba(255,134,72,0.15) 0%, transparent 60%), radial-gradient(ellipse at 30% 70%, rgba(6,95,70,0.12) 0%, transparent 60%)',
      }}
    >
      {/* Static organic shapes */}
      {[
        { size: 180, x: '58%', y: '25%', color: 'rgba(255,134,72,0.2)', delay: '0s' },
        { size: 120, x: '72%', y: '55%', color: 'rgba(6,95,70,0.18)', delay: '1s' },
        { size: 90, x: '40%', y: '65%', color: 'rgba(255,134,72,0.15)', delay: '2s' },
        { size: 70, x: '80%', y: '30%', color: 'rgba(245,158,11,0.2)', delay: '0.5s' },
        { size: 50, x: '50%', y: '40%', color: 'rgba(6,95,70,0.12)', delay: '1.5s' },
      ].map((shape, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
            background: shape.color,
            filter: 'blur(32px)',
            animation: `float-${i % 3} 6s ease-in-out infinite`,
            animationDelay: shape.delay,
          }}
        />
      ))}
    </div>
  )
}
