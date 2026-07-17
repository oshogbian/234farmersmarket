import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthProvider'
import { AppInitializer } from './components/layout/AppInitializer'
import { Layout } from './components/layout/Layout'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { Home } from './pages/Home'
import { Shop } from './pages/Shop'
import { About } from './pages/About'
import { Sourcing } from './pages/Sourcing'
import { FAQ } from './pages/FAQ'
import { Checkout } from './pages/Checkout'
import { Orders } from './pages/Orders'

const Builder = lazy(() =>
  import('./pages/Builder').then((m) => ({ default: m.Builder })),
)

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppInitializer>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route
                path="/build"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <Builder />
                  </Suspense>
                }
              />
              <Route path="/shop" element={<Shop />} />
              <Route path="/about" element={<About />} />
              <Route path="/sourcing" element={<Sourcing />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/orders" element={<Orders />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppInitializer>
    </AuthProvider>
  )
}
