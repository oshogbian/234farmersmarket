import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { animated, useSpring } from '@react-spring/three'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import type { Group } from 'three'

interface ProductPackageProps {
  color?: string
  imageUrl?: string
  position?: [number, number, number]
  floating?: boolean
  floatOffset?: number
  scale?: number
  dropping?: boolean
  onDropComplete?: () => void
}

function isRasterImage(url: string): boolean {
  return /\.(png|jpe?g|webp)$/i.test(url)
}

function PackageMeshTextured({
  color,
  imageUrl,
  scale,
}: {
  color: string
  imageUrl: string
  scale: number
}) {
  const texture = useTexture(imageUrl)
  texture.colorSpace = THREE.SRGBColorSpace

  return (
    <group scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[0.52, 0.36, 0.28]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0, 0.142]}>
        <planeGeometry args={[0.48, 0.32]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.12} roughness={0.05} metalness={0.9} />
      </mesh>
      <mesh position={[0, 0.02, 0.143]}>
        <planeGeometry args={[0.38, 0.26]} />
        <meshStandardMaterial map={texture} roughness={0.5} metalness={0.05} />
      </mesh>
      <mesh position={[0, -0.16, 0]}>
        <boxGeometry args={[0.52, 0.04, 0.28]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.25} />
      </mesh>
    </group>
  )
}

function PackageMeshPlain({ color, scale }: { color: string; scale: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[0.52, 0.36, 0.28]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0, 0.142]}>
        <planeGeometry args={[0.48, 0.32]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.12} roughness={0.05} metalness={0.9} />
      </mesh>
      <mesh position={[0, 0.02, 0.143]}>
        <planeGeometry args={[0.38, 0.26]} />
        <meshStandardMaterial color="#0c3823" roughness={0.75} />
      </mesh>
      <mesh position={[0, -0.16, 0]}>
        <boxGeometry args={[0.52, 0.04, 0.28]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.25} />
      </mesh>
    </group>
  )
}

function PackageMesh({
  color,
  imageUrl,
  scale,
}: {
  color: string
  imageUrl?: string
  scale: number
}) {
  if (imageUrl && isRasterImage(imageUrl)) {
    return <PackageMeshTextured color={color} imageUrl={imageUrl} scale={scale} />
  }
  return <PackageMeshPlain color={color} scale={scale} />
}

export function ProductPackage({
  color = '#8B6914',
  imageUrl,
  position = [0, 0, 0],
  floating = false,
  floatOffset = 0,
  scale = 1,
  dropping = false,
  onDropComplete,
}: ProductPackageProps) {
  const groupRef = useRef<Group>(null)
  const dropCompleteRef = useRef(false)

  const { y } = useSpring({
    y: position[1],
    from: { y: position[1] + 2.2 },
    config: { mass: 1, tension: 140, friction: 16 },
    immediate: !dropping,
    onRest: () => {
      if (dropping && !dropCompleteRef.current) {
        dropCompleteRef.current = true
        onDropComplete?.()
      }
    },
  })

  useFrame((state) => {
    if (!groupRef.current || !floating) return
    groupRef.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 1.2 + floatOffset) * 0.12
    groupRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.5 + floatOffset) * 0.2
  })

  const mesh = <PackageMesh color={color} imageUrl={imageUrl} scale={scale} />

  if (dropping) {
    const AnimatedGroup = animated.group
    return (
      <AnimatedGroup position-x={position[0]} position-y={y} position-z={position[2]}>
        {mesh}
      </AnimatedGroup>
    )
  }

  if (floating) {
    return (
      <group ref={groupRef} position={position}>
        {mesh}
      </group>
    )
  }

  return <group position={position}>{mesh}</group>
}

export function FloatingProduct({
  color,
  imageUrl,
  position,
  floatOffset = 0,
  scale = 0.8,
}: {
  color: string
  imageUrl?: string
  position: [number, number, number]
  floatOffset?: number
  scale?: number
}) {
  return (
    <ProductPackage
      color={color}
      imageUrl={imageUrl}
      position={position}
      floating
      floatOffset={floatOffset}
      scale={scale}
    />
  )
}
