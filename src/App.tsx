import { lazy, Suspense, useEffect } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { Layout } from './components/Layout'
import { Preloader } from './components/Preloader'
import { SiteProvider } from './SiteProvider'
import Home from './pages/Home'
import Services from './pages/Services'
import Engins from './pages/Engins'
import Realisations from './pages/Realisations'
import APropos from './pages/APropos'
import Contact from './pages/Contact'

const Admin = lazy(() => import('./pages/Admin'))

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 90)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <Preloader />
      <BrowserRouter>
        <ScrollManager />
        <Routes>
          <Route path="/admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
          <Route
            element={
              <SiteProvider>
                <Layout />
              </SiteProvider>
            }
          >
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/engins" element={<Engins />} />
            <Route path="/realisations" element={<Realisations />} />
            <Route path="/a-propos" element={<APropos />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}
