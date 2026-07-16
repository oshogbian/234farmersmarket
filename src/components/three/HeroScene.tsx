import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, ContactShadows } from '@react-three/drei'
import { DeliveryBox } from './DeliveryBox'
import { FloatingProduct } from './ProductPackage'
import { useProductStore } from '../../store/useProductStore'
import { useReducedMotion } from '../../hooks/useReducedMotion'

function HeroSceneContent() {
  const reducedMotion = useReducedMotion()
  const products = useProductStore((s) => s.products)
  const heroProducts = products.slice(0, 5)

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow color="#ffe8b0" />
      <pointLight position={[-3, 2, -2]} intensity={0.6} color="#d4af37" />
      <spotLight
        position={[0, 6, 0]}
        angle={0.4}
        penumbra={0.8}
        intensity={0.8}
        color="#76a04f"
      />

      <Environment preset="forest" />

      <group position={[0, -0.2, 0]}>
        <DeliveryBox
          floating={!reducedMotion}
          scale={1.1}
          rotationSpeed={reducedMotion ? 0 : 0.004}
        />

        {heroProducts.map((product, i) => {
          const angle = (i / heroProducts.length) * Math.PI * 2
          const radius = 1.8
          return (
            <FloatingProduct
              key={product.id}
              color={product.color}
              position={[
                Math.cos(angle) * radius,
                0.3 + (i % 2) * 0.4,
                Math.sin(angle) * radius,
              ]}
              floatOffset={i * 1.5}
              scale={0.7}
            />
          )
        })}
      </group>

      <ContactShadows
        position={[0, -0.6, 0]}
        opacity={0.4}
        scale={8}
        blur={2.5}
        far={4}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 3}
      />
    </>
  )
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#0c3823" wireframe />
    </mesh>
  )
}

export function HeroScene() {
  return (
    <div className="relative h-[400px] w-full md:h-[600px]" aria-hidden>
      <Canvas
        shadows
        camera={{ position: [0, 1.5, 4], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <HeroSceneContent />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-evergreen via-transparent to-transparent" />
    </div>
  )
}

export function HeroSceneFallback() {
  return (
    <div className="relative flex h-[400px] w-full items-center justify-center md:h-[600px]">
      <img
        src="/images/hero-reference.png"
        alt="234 Farmers Market delivery box with African essentials"
        className="h-full w-full object-cover opacity-80"
      />
    </div>
  )
}
