import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import type { Group } from 'three'

interface DeliveryBoxProps {
  isOpen?: boolean
  scale?: number
  floating?: boolean
  rotationSpeed?: number
}

export function DeliveryBox({
  isOpen = false,
  scale = 1,
  floating = false,
  rotationSpeed = 0.003,
}: DeliveryBoxProps) {
  const groupRef = useRef<Group>(null)
  const logo = useTexture('/images/logo.png')
  logo.colorSpace = THREE.SRGBColorSpace
  const lidAngle = isOpen ? -Math.PI * 0.55 : 0

  useFrame((state) => {
    if (!groupRef.current) return
    if (floating) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.08
      groupRef.current.rotation.y += rotationSpeed
    }
  })

  return (
    <group ref={groupRef} scale={scale}>
      {/* Box body */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.9, 1.2]} />
        <meshStandardMaterial color="#0c3823" roughness={0.65} metalness={0.12} />
      </mesh>

      {/* Interior */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[1.45, 0.75, 1.05]} />
        <meshStandardMaterial color="#061009" roughness={0.95} />
      </mesh>

      {/* Gold stripe */}
      <mesh position={[0, -0.15, 0.605]}>
        <boxGeometry args={[1.62, 0.12, 0.02]} />
        <meshStandardMaterial color="#d4af37" roughness={0.25} metalness={0.65} />
      </mesh>

      {/* Field lines (mockup detail) */}
      {[0.08, 0, -0.08].map((y) => (
        <mesh key={y} position={[0, y, 0.606]}>
          <boxGeometry args={[1.1, 0.015, 0.01]} />
          <meshStandardMaterial color="#76a04f" roughness={0.8} transparent opacity={0.35} />
        </mesh>
      ))}

      {/* Logo decal */}
      <mesh position={[0, 0.12, 0.608]}>
        <planeGeometry args={[0.55, 0.55]} />
        <meshStandardMaterial map={logo} transparent roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Lid */}
      <group position={[0, 0.45, -0.6]} rotation={[lidAngle, 0, 0]}>
        <mesh position={[0, 0, 0.6]} castShadow>
          <boxGeometry args={[1.65, 0.08, 1.25]} />
          <meshStandardMaterial color="#0a2e1c" roughness={0.55} metalness={0.18} />
        </mesh>
        <mesh position={[0, 0.045, 0.6]}>
          <boxGeometry args={[1.5, 0.015, 1.1]} />
          <meshStandardMaterial color="#d4af37" roughness={0.28} metalness={0.55} />
        </mesh>
      </group>

      {/* Pedestal */}
      <mesh position={[0, -0.55, 0]} receiveShadow>
        <cylinderGeometry args={[1.15, 1.25, 0.1, 48]} />
        <meshStandardMaterial color="#061009" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.49, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.08, 0.018, 12, 64]} />
        <meshStandardMaterial color="#d4af37" roughness={0.2} metalness={0.7} emissive="#d4af37" emissiveIntensity={0.15} />
      </mesh>
    </group>
  )
}
