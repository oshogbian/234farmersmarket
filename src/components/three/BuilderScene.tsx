import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, ContactShadows, Preload, useTexture } from '@react-three/drei'
import { DeliveryBox } from './DeliveryBox'
import { ProductPackage } from './ProductPackage'
import { useProductStore } from '../../store/useProductStore'
import { useCartStore } from '../../store/useCartStore'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface DroppingItem {
  id: string
  productId: string
  key: string
}

interface BuilderSceneProps {
  enableControls: boolean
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

function BuilderSceneContent({ enableControls }: BuilderSceneProps) {
  const items = useCartStore((s) => s.items)
  const reducedMotion = useReducedMotion()
  const [dropping, setDropping] = useState<DroppingItem[]>([])
  const [dropGlow, setDropGlow] = useState(false)
  const prevItemsRef = useRef<string>('')

  useTexture.preload('/images/logo.png')

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const isOpen = totalItems > 0

  useEffect(() => {
    const serialized = JSON.stringify(items)
    if (prevItemsRef.current && serialized !== prevItemsRef.current) {
      const prevItems: { productId: string; quantity: number }[] = JSON.parse(prevItemsRef.current)
      const prevTotal = prevItems.reduce((s, i) => s + i.quantity, 0)
      const currTotal = items.reduce((s, i) => s + i.quantity, 0)

      if (currTotal > prevTotal) {
        let addedId = items[items.length - 1]?.productId
        for (const item of items) {
          const prev = prevItems.find((p) => p.productId === item.productId)
          if (!prev || item.quantity > prev.quantity) {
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
    for (let q = 0; q < item.quantity; q++) {
      packedItems.push({ productId: item.productId, index: packedItems.length })
    }
  })

  return (
    <>
      <color attach="background" args={['#071510']} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 8, 4]} intensity={1.15} castShadow color="#ffe8b0" shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-3, 2, -2]} intensity={0.45} color="#d4af37" />
      <pointLight position={[2, 1, 3]} intensity={0.25} color="#76a04f" />

      <DropGlow active={dropGlow} />

      <Environment preset="forest" />

      <group position={[0, -0.15, 0]}>
        <DeliveryBox isOpen={isOpen} scale={1.15} />

        {packedItems.slice(0, Math.max(0, packedItems.length - dropping.length)).map(({ productId, index }) => {
          const product = useProductStore.getState().getProduct(productId)
          if (!product) return null

          const cols = 3
          const row = Math.floor(index / cols)
          const col = index % cols
          const x = (col - 1) * 0.42
          const z = (row % 2) * 0.32 - 0.08
          const y = -0.08 + Math.floor(row / 2) * 0.22

          return (
            <ProductPackage
              key={`packed-${productId}-${index}`}
              color={product.color}
              imageUrl={product.image}
              position={[x, y, z]}
              scale={0.52}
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
              scale={0.52}
              dropping={!reducedMotion}
              onDropComplete={() =>
                setDropping((prev) => prev.filter((d) => d.key !== drop.key))
              }
            />
          )
        })}
      </group>

      <ContactShadows position={[0, -0.58, 0]} opacity={0.55} scale={7} blur={2.5} far={3.5} color="#000000" />

      {enableControls && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2.15}
          minPolarAngle={Math.PI / 4.5}
          target={[0, 0, 0]}
        />
      )}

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

export function BuilderScene({ enableControls }: BuilderSceneProps) {
  return (
    <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-2xl bg-[#071510]" aria-hidden>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,_rgba(212,175,55,0.12),_transparent_60%)]" />
      <Canvas
        shadows
        camera={{ position: [0, 1.6, 3.8], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
      >
        <Suspense fallback={<SceneLoader />}>
          <BuilderSceneContent enableControls={enableControls} />
        </Suspense>
      </Canvas>
    </div>
  )
}

export function BuilderSceneFallback({ itemCount }: { itemCount: number }) {
  return (
    <div className="relative flex h-full min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#071510] p-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,_rgba(212,175,55,0.1),_transparent_65%)]" />
      <img
        src="/images/hero.png"
        alt="234 Farmers Market box preview"
        className="relative max-h-[220px] w-full max-w-sm object-contain opacity-90"
      />
      {itemCount > 0 && (
        <span className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full bg-gold text-sm font-bold text-evergreen shadow-lg">
          {itemCount}
        </span>
      )}
      <p className="relative mt-4 text-center text-body-sm text-cream/50">
        {itemCount === 0
          ? 'Add products to see your box fill up'
          : `${itemCount} item${itemCount !== 1 ? 's' : ''} in your box`}
      </p>
    </div>
  )
}
