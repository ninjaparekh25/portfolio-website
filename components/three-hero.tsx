"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Points, PointMaterial } from "@react-three/drei"
import type * as THREE from "three"
import { useMemo, useRef } from "react"

function TorusKnot() {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((state, delta) => {
    ref.current.rotation.x += delta * 0.2
    ref.current.rotation.y += delta * 0.15
  })
  return (
    <mesh ref={ref} position={[0, 0, 0]}>
      <torusKnotGeometry args={[1.1, 0.28, 220, 32]} />
      <meshStandardMaterial color="#22d3ee" metalness={0.6} roughness={0.2} wireframe />
    </mesh>
  )
}

function Starfield() {
  const ref = useRef<any>()
  const positions = useMemo(() => {
    const pts = new Float32Array(1500 * 3)
    for (let i = 0; i < 1500; i++) {
      const r = 8 + Math.random() * 18
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)
      pts.set([x, y, z], i * 3)
    }
    return pts
  }, [])
  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.02
  })
  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial color="#eab308" size={0.012} sizeAttenuation depthWrite={false} transparent opacity={0.7} />
    </Points>
  )
}

export default function ThreeHero() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 50 }} dpr={[1, 2]} className="h-full w-full">
      <color attach="background" args={["#0B0F14"]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 2]} intensity={1} color={"#22d3ee"} />
      <directionalLight position={[-4, -2, -3]} intensity={0.4} color={"#eab308"} />
      <TorusKnot />
      <Starfield />
      {/* Controls disabled for production but handy while tweaking */}
      {/* <OrbitControls enableZoom={false} /> */}
    </Canvas>
  )
}
