import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, ContactShadows, Environment, Preload, useTexture } from '@react-three/drei'
import { DeliveryBox } from './DeliveryBox'
import { ProductPackage } from './ProductPackage'
import { ResponsiveCamera } from './ResponsiveCamera'
import { useProductStore } from '../../store/useProductStore'
import { useCartStore } from '../../store/useCartStore'
import { packagesForWeight } from '../../lib/weight'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSceneViewport } from '../../hooks/useSceneViewport'

interface DroppingItem {
  id: string
  productId: string
  key: string
}

interface BuilderSceneContentProps {
  enableControls: boolean
  isMobile: boolean
  autoRotate: boolean
  quality: ReturnType<typeof useSceneViewport>['quality']
}

function DropGlow({ active }: { active: boolean }) {
  if (!active) return null
  return (
    <spotLight
      position={[0, 2.5, 1]}
      angle={0.35}
      penumbra={0.9}
      intensity={2}
      color="#d4af37"
      distance={6}
    />
  )
}

function BuilderSceneContent({
  enableControls,
  isMobile,
  autoRotate,
  quality,
  camera,
}: BuilderSceneContentProps & { camera: ReturnType<typeof useSceneViewport>['camera'] }) {
  const items = useCartStore((s) => s.items)
  const reducedMotion = useReducedMotion()
  const [dropping, setDropping] = useState<DroppingItem[]>([])
  const [dropGlow, setDropGlow] = useState(false)
  const prevItemsRef = useRef<string>('')

  useTexture.preload('/images/logo.png')

  const totalWeight = items.reduce((sum, i) => sum + i.weightKg, 0)
  const isOpen = totalWeight > 0

  useEffect(() => {
    const serialized = JSON.stringify(items)
    if (prevItemsRef.current && serialized !== prevItemsRef.current) {
      const prevItems: { productId: string; weightKg: number }[] = JSON.parse(prevItemsRef.current)
      const prevWeight = prevItems.reduce((s, i) => s + i.weightKg, 0)
      const currWeight = items.reduce((s, i) => s + i.weightKg, 0)

      if (currWeight > prevWeight) {
        let addedId = items[items.length - 1]?.productId
        for (const item of items) {
          const prev = prevItems.find((p) => p.productId === item.productId)
          if (!prev || item.weightKg > prev.weightKg) {
            addedId = item.productId
            break
          }
        }
        if (addedId) {
          const key = `${addedId}-${Date.now()}`
          setDropping((prev) => [...prev, { id: key, productId: addedId!, key }])
          setDropGlow(true)
          window.setTimeout(() => setDropGlow(false), 600)
        }
      }
    }
    prevItemsRef.current = serialized
  }, [items])

  const packedItems: { productId: string; index: number }[] = []
  items.forEach((item) => {
    const product = useProductStore.getState().getProduct(item.productId)
    if (!product) return
    const count = packagesForWeight(product, item.weightKg)
    for (let q = 0; q < count; q++) {
      packedItems.push({ productId: item.productId, index: packedItems.length })
    }
  })

  const shadowSize = quality.shadowMapSize

  return (
    <>
      <color attach="background" args={['#071510']} />
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[5, 8, 4]}
        intensity={1.15}
        castShadow={quality.shadows}
        color="#ffe8b0"
        shadow-mapSize={[shadowSize, shadowSize]}
      />
      <pointLight position={[-3, 2, -2]} intensity={0.45} color="#d4af37" />
      <pointLight position={[2, 1, 3]} intensity={0.25} color="#76a04f" />

      <DropGlow active={dropGlow} />

      <Environment preset="forest" />

      <group position={[0, -0.15, 0]}>
        <DeliveryBox isOpen={isOpen} scale={quality.boxScale} />

        {packedItems.slice(0, Math.max(0, packedItems.length - dropping.length)).map(({ productId, index }) => {
          const product = useProductStore.getState().getProduct(productId)
          if (!product) return null

          const cols = isMobile ? 2 : 3
          const row = Math.floor(index / cols)
          const col = index % cols
          const x = (col - (cols - 1) / 2) * (isMobile ? 0.38 : 0.42)
          const z = (row % 2) * 0.32 - 0.08
          const y = -0.08 + Math.floor(row / 2) * 0.2

          return (
            <ProductPackage
              key={`packed-${productId}-${index}`}
              color={product.color}
              imageUrl={product.image}
              position={[x, y, z]}
              scale={quality.packageScale}
            />
          )
        })}

        {dropping.map((drop) => {
          const product = useProductStore.getState().getProduct(drop.productId)
          if (!product) return null
          return (
            <ProductPackage
              key={drop.key}
              color={product.color}
              imageUrl={product.image}
              position={[0, -0.08, 0]}
              scale={quality.packageScale}
              dropping={!reducedMotion}
              onDropComplete={() =>
                setDropping((prev) => prev.filter((d) => d.key !== drop.key))
              }
            />
          )
        })}
      </group>

      <ContactShadows
        position={[0, -0.58, 0]}
        opacity={0.55}
        scale={7}
        blur={2.5}
        far={3.5}
        color="#000000"
        frames={isMobile ? 1 : Infinity}
      />

      <ResponsiveCamera
        config={camera}
        enableControls={enableControls}
        autoRotate={autoRotate}
        isMobile={isMobile}
      />

      {isMobile && <AdaptiveDpr pixelated />}

      <Preload all />
    </>
  )
}

function SceneLoader() {
  return (
    <mesh>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color="#0c3823" wireframe />
    </mesh>
  )
}

interface BuilderSceneProps {
  enableControls: boolean
  isMobile: boolean
  aspect: number
}

export function BuilderScene({ enableControls, isMobile, aspect }: BuilderSceneProps) {
  const reducedMotion = useReducedMotion()
  const { camera, quality, sceneMinHeight } = useSceneViewport(aspect)
  const autoRotate = !enableControls && !isMobile && !reducedMotion

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-[#071510] touch-none ${sceneMinHeight}`}
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_30%,_rgba(212,175,55,0.12),_transparent_60%)]" />
      <Canvas
        shadows={quality.shadows}
        camera={{ position: camera.position, fov: camera.fov }}
        dpr={quality.dpr}
        className="!absolute inset-0"
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
        }}
        style={{ touchAction: 'none' }}
      >
        <Suspense fallback={<SceneLoader />}>
          <BuilderSceneContent
            enableControls={enableControls}
            isMobile={isMobile}
            autoRotate={autoRotate}
            quality={quality}
            camera={camera}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}

export function BuilderSceneFallback({
  totalWeight,
  className = '',
}: {
  totalWeight: number
  className?: string
}) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#071510] p-4 min-h-[280px] h-[44vh] max-h-[400px] sm:min-h-[420px] sm:h-[55vh] sm:max-h-[560px] lg:min-h-[520px] lg:h-full lg:max-h-none ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,_rgba(212,175,55,0.1),_transparent_65%)]" />
      <img
        src="/images/hero.png"
        alt="234 Farmers Market box preview"
        className="relative max-h-[45%] w-full max-w-sm object-contain opacity-90 sm:max-h-[220px]"
      />
      {totalWeight > 0 && (
        <span className="absolute right-4 top-4 flex h-9 min-w-9 items-center justify-center rounded-full bg-gold px-2 text-xs font-bold text-evergreen shadow-lg sm:right-6 sm:top-6">
          {totalWeight.toFixed(1)} kg
        </span>
      )}
      <p className="relative mt-4 px-4 text-center text-body-sm text-cream/50">
        {totalWeight === 0
          ? 'Set a weight and add products to see your box fill up'
          : `${totalWeight.toFixed(1)} kg in your box`}
      </p>
    </div>
  )
}
