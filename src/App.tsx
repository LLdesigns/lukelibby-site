import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'

import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { EffectsLayer } from './components/EffectsLayer'
import { PaperLiftReveal } from './components/PaperLiftReveal'
import { GridBackdrop } from './components/GridBackdrop'
import { Header } from './components/Header'
import { ScrollProgress } from './components/ScrollProgress'
import { ScrollToHash } from './components/ScrollToHash'
import { SiteFooter } from './components/SiteFooter'
import { HoneycombLaunchOverlay } from './components/v2/HoneycombLaunchOverlay'
import { ScrollToHash } from './components/ScrollToHash'
import { V2ProjectPage } from './pages/v2/V2ProjectPage'
import { V3LandingPage } from './pages/v3/V3LandingPage'
import { V3MyWorkPage } from './pages/v3/V3MyWorkPage'
import { AuthPage } from './pages/AuthPage'
import { ResetPasswordPage } from './pages/ResetPasswordPage'
import { DashboardPage } from './pages/DashboardPage'
import { DiscoveryPage } from './pages/DiscoveryPage'
import { ResumePrintPage } from './pages/ResumePrintPage'
import { BrandSystemPage } from './pages/BrandSystemPage'
import { TerrapinOutdoorsBrandSystemPage } from './pages/TerrapinOutdoorsBrandSystemPage'
import { ReplenishHealthBrandSystemPage } from './pages/ReplenishHealthBrandSystemPage'
import { NotesLayer } from './components/notes/NotesLayer'

/** Set to true to show the sticky notes overlay */
const NOTES_FEATURE_ENABLED = false

/** Old story / case-study / v2 / renamed work URLs → current project pages. */
const LEGACY_TO_WORK: Record<string, string> = {
  wyldtracks: '/work/wyldtracks',
  nutriant: '/work/wyldtracks',
  'play-it-pro': '/work/play-it-pro',
  'presentation-builder': '/work/presentation-generation',
  plottr: '/work/presentation-generation',
  'ai-lab-production': '/work/ai-lab-production',
  slidekit: '/work/presentation-toolset',
  videokit: '/work/video-review',
  luma: '/work/ai-quality-review',
  ovrmaps: '/work/ovrmaps',
  'video-review': '/work/video-review',
  'presentation-toolset': '/work/presentation-toolset',
  'presentation-generation': '/work/presentation-generation',
  'ai-quality-review': '/work/ai-quality-review',
}

/** Renamed work slugs that should 301-style redirect to the public URL. */
const WORK_SLUG_REDIRECTS: Record<string, string> = {
  videokit: '/work/video-review',
  slidekit: '/work/presentation-toolset',
  plottr: '/work/presentation-generation',
  luma: '/work/ai-quality-review',
  'presentation-builder': '/work/presentation-generation',
}

function WorkProjectOrRedirect() {
  const { slug } = useParams<{ slug: string }>()
  if (slug && WORK_SLUG_REDIRECTS[slug]) {
    return <Navigate to={WORK_SLUG_REDIRECTS[slug]} replace />
  }
  return <V2ProjectPage />
}

function LegacyStoryRedirect() {
  const { slug } = useParams<{ slug: string }>()
  if (!slug) return <Navigate to="/" replace />
  const next = LEGACY_TO_WORK[slug]
  return <Navigate to={next ?? '/'} replace />
}

function LegacyV2WorkRedirect() {
  const { slug } = useParams<{ slug: string }>()
  if (!slug) return <Navigate to="/" replace />
  const next = LEGACY_TO_WORK[slug] ?? `/work/${slug}`
  return <Navigate to={next} replace />
}

function LegacyBrandSystemRedirect() {
  const { slug } = useParams<{ slug: string }>()
  if (!slug) return <Navigate to="/work" replace />
  return <Navigate to={`/brand-systems/${slug}`} replace />
}

/** Legacy archive and tools. Public home is `/`; project pages are `/work/:slug`. */
function SiteApp() {
  return (
    <>
      <GridBackdrop />
      <EffectsLayer />
      <PaperLiftReveal />
      <ScrollProgress />
      <ScrollToHash />
      <Header />
      <Routes>
        <Route path="/stories/:slug" element={<LegacyStoryRedirect />} />
        <Route path="/case-studies/:slug" element={<LegacyStoryRedirect />} />
        <Route
          path="/brand-systems/dog-friendly-places"
          element={<Navigate to="/brand-systems/terrapin-outdoors" replace />}
        />
        <Route
          path="/brand-systems/ovrmaps"
          element={<Navigate to="/brand-systems/terrapin-outdoors" replace />}
        />
        <Route
          path="/brand-systems/terrapin-outdoors"
          element={<TerrapinOutdoorsBrandSystemPage />}
        />
        <Route
          path="/brand-systems/compliance-engine"
          element={<Navigate to="/brand-systems/replenish-health" replace />}
        />
        <Route
          path="/brand-systems/replenish-health"
          element={<ReplenishHealthBrandSystemPage />}
        />
        <Route path="/brand-systems/:slug" element={<BrandSystemPage />} />
        <Route path="/product-systems/:slug" element={<LegacyBrandSystemRedirect />} />
        <Route path="/resume" element={<Navigate to={{ pathname: '/', hash: '#about' }} replace />} />
        <Route path="/contact" element={<Navigate to={{ pathname: '/', hash: '#contact' }} replace />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requireAdmin>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="/client" element={<Navigate to="/dashboard" replace />} />
        <Route
          path="/consulting"
          element={<Navigate to={{ pathname: '/', hash: '#contact' }} replace />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <SiteFooter />
      {NOTES_FEATURE_ENABLED && <NotesLayer />}
    </>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <ScrollToHash />
          <HoneycombLaunchOverlay />
          <Routes>
            <Route path="/" element={<V3LandingPage />} />
            <Route path="/work" element={<V3MyWorkPage />} />
            <Route path="/work/:slug" element={<WorkProjectOrRedirect />} />
            <Route path="/v2" element={<Navigate to="/" replace />} />
            <Route path="/v3" element={<Navigate to="/" replace />} />
            <Route path="/v2/work/:slug" element={<LegacyV2WorkRedirect />} />
            <Route path="/resume/print" element={<ResumePrintPage />} />
            <Route path="/discovery" element={<DiscoveryPage />} />
            <Route path="/*" element={<SiteApp />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
