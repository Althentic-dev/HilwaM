import { lazy, Suspense, useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppShell } from '@/app/layouts/AppShell'
import { AppIcon } from '@/components/ui/AppIcon'

const LandingPage = lazy(() =>
  import('@/features/home/LandingPage').then((module) => ({ default: module.LandingPage })),
)
const LearnDashboardPage = lazy(() =>
  import('@/features/learn/LearnDashboardPage').then((module) => ({ default: module.LearnDashboardPage })),
)
const MaterialIntroPage = lazy(() =>
  import('@/features/materials/MaterialIntroPage').then((module) => ({ default: module.MaterialIntroPage })),
)
const MaterialComparisonPage = lazy(() =>
  import('@/features/materials/MaterialComparisonPage').then((module) => ({
    default: module.MaterialComparisonPage,
  })),
)
const MaterialInterdependencePage = lazy(() =>
  import('@/features/materials/MaterialInterdependencePage').then((module) => ({
    default: module.MaterialInterdependencePage,
  })),
)
const ModuleOverviewPage = lazy(() =>
  import('@/features/materials/ModuleOverviewPage').then((module) => ({
    default: module.ModuleOverviewPage,
  })),
)
const MediaHubPage = lazy(() =>
  import('@/features/media/MediaHubPage').then((module) => ({ default: module.MediaHubPage })),
)
const MediaGamePage = lazy(() =>
  import('@/features/media/MediaGamePage').then((module) => ({ default: module.MediaGamePage })),
)
const QuizGamePage = lazy(() =>
  import('@/features/media/QuizGamePage').then((module) => ({ default: module.QuizGamePage })),
)
const StarCollectionPage = lazy(() =>
  import('@/features/media/StarCollectionPage').then((module) => ({
    default: module.StarCollectionPage,
  })),
)
const CertificatePage = lazy(() =>
  import('@/features/media/CertificatePage').then((module) => ({ default: module.CertificatePage })),
)
const ActivityMeeting1Page = lazy(() =>
  import('@/features/activities/ActivityMeeting1Page').then((module) => ({
    default: module.ActivityMeeting1Page,
  })),
)
const ActivityMeeting2Page = lazy(() =>
  import('@/features/activities/ActivityMeeting2Page').then((module) => ({
    default: module.ActivityMeeting2Page,
  })),
)
const Worksheet1Page = lazy(() =>
  import('@/features/worksheets/Worksheet1Page').then((module) => ({ default: module.Worksheet1Page })),
)
const Worksheet2Page = lazy(() =>
  import('@/features/worksheets/Worksheet2Page').then((module) => ({ default: module.Worksheet2Page })),
)
const Worksheet3Page = lazy(() =>
  import('@/features/worksheets/Worksheet3Page').then((module) => ({ default: module.Worksheet3Page })),
)
const AssessmentPage = lazy(() =>
  import('@/features/assessment/AssessmentPage').then((module) => ({ default: module.AssessmentPage })),
)
const ResultsPage = lazy(() =>
  import('@/features/assessment/ResultsPage').then((module) => ({ default: module.ResultsPage })),
)
const ReflectionPage = lazy(() =>
  import('@/features/reflection/ReflectionPage').then((module) => ({ default: module.ReflectionPage })),
)
const GlossaryPage = lazy(() =>
  import('@/features/glossary/GlossaryPage').then((module) => ({ default: module.GlossaryPage })),
)
const TeacherPage = lazy(() =>
  import('@/features/teacher/TeacherPage').then((module) => ({ default: module.TeacherPage })),
)
const SettingsPage = lazy(() =>
  import('@/features/settings/SettingsPage').then((module) => ({ default: module.SettingsPage })),
)
const NotFoundPage = lazy(() =>
  import('@/features/home/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
)

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

function RouteFallback() {
  return (
    <div className="flex min-h-[50dvh] items-center justify-center" role="status" aria-label="Memuat halaman">
      <AppIcon name="loader" size={30} className="animate-spin text-primary" />
      <span className="sr-only">Memuat halaman…</span>
    </div>
  )
}

export function AppRouter() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route element={<AppShell />}>
            <Route path="/belajar" element={<LearnDashboardPage />} />

            <Route path="/materi" element={<Navigate to="/materi/pengantar" replace />} />
            <Route path="/materi/pengantar" element={<MaterialIntroPage />} />
            <Route path="/materi/perbandingan" element={<MaterialComparisonPage />} />
            <Route path="/materi/interdependensi" element={<MaterialInterdependencePage />} />
            <Route path="/modul" element={<ModuleOverviewPage />} />

            <Route path="/media" element={<MediaHubPage />} />
            <Route path="/media/game/:gameKey" element={<MediaGamePage />} />
            <Route path="/media/kuis" element={<QuizGamePage />} />
            <Route path="/media/bintang" element={<StarCollectionPage />} />
            <Route path="/media/sertifikat" element={<CertificatePage />} />

            <Route path="/aktivitas" element={<Navigate to="/aktivitas/pertemuan-1" replace />} />
            <Route path="/aktivitas/pertemuan-1" element={<ActivityMeeting1Page />} />
            <Route path="/aktivitas/pertemuan-2" element={<ActivityMeeting2Page />} />

            <Route path="/lkpd" element={<Navigate to="/lkpd/1" replace />} />
            <Route path="/lkpd/1" element={<Worksheet1Page />} />
            <Route path="/lkpd/2" element={<Worksheet2Page />} />
            <Route path="/lkpd/3" element={<Worksheet3Page />} />

            <Route path="/evaluasi" element={<AssessmentPage />} />
            <Route path="/hasil" element={<ResultsPage />} />
            <Route path="/refleksi" element={<ReflectionPage />} />
            <Route path="/glosarium" element={<GlossaryPage />} />
            <Route path="/guru" element={<TeacherPage />} />
            <Route path="/pengaturan" element={<SettingsPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </HashRouter>
  )
}
