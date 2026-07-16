import { useEffect } from 'react'
import { getAnalytics, isSupported } from 'firebase/analytics'
import { getFirebaseApp, isFirebaseConfigured } from '../../lib/firebase'
import { useProductStore } from '../../store/useProductStore'

export function FirebaseBanner() {
  const loading = useProductStore((s) => s.loading)

  if (loading || isFirebaseConfigured()) return null

  return (
    <div className="bg-amber-warn/10 px-4 py-2 text-center text-xs text-amber-warn">
      Firebase not configured — using local mock data. Copy <code className="text-gold">.env.example</code> to{' '}
      <code className="text-gold">.env</code> and add your Firebase credentials.
    </div>
  )
}

export function AppInitializer({ children }: { children: React.ReactNode }) {
  const loadProducts = useProductStore((s) => s.loadProducts)

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  useEffect(() => {
    if (!isFirebaseConfigured() || !import.meta.env.VITE_FIREBASE_MEASUREMENT_ID) return

    isSupported().then((supported) => {
      if (supported) {
        getAnalytics(getFirebaseApp())
      }
    })
  }, [])

  return (
    <>
      <FirebaseBanner />
      {children}
    </>
  )
}
