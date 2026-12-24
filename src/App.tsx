/**
 * Router — owned by Member 1. Member 4 never edits this file: every screen already has a route.
 * Students without an account are sent to the onboarding flow (welcome → language → placement).
 * Screens not needed on first load are lazy-loaded (smaller first download on cheap phones);
 * the service worker still precaches them, so they work offline.
 */
import { lazy, Suspense } from 'react'
import type { ComponentType } from 'react'
import { Navigate, Outlet, Route, Routes } from 'react-router'
import { Mascot } from './components'
import { HomeScreen } from './screens/home/HomeScreen'
import { ReaderScreen } from './screens/learn/ReaderScreen'
import { NotFoundScreen } from './screens/NotFoundScreen'
import { LanguageScreen } from './screens/onboarding/LanguageScreen'
import { LessonCompleteScreen } from './screens/onboarding/LessonCompleteScreen'
import { PlacementScreen } from './screens/onboarding/PlacementScreen'
import { WelcomeScreen } from './screens/onboarding/WelcomeScreen'
import { ROUTES } from './routes'
import { useAppStore } from './store/useAppStore'

const named = <T extends Record<string, unknown>>(load: () => Promise<T>, name: keyof T) =>
  lazy(() => load().then((m) => ({ default: m[name] as ComponentType })))

const ProgressScreen = named(() => import('./screens/progress/ProgressScreen'), 'ProgressScreen')
const ProfileScreen = named(() => import('./screens/profile/ProfileScreen'), 'ProfileScreen')
const WriteScreen = named(() => import('./screens/write/WriteScreen'), 'WriteScreen')
const ScanScreen = named(() => import('./screens/scan/ScanScreen'), 'ScanScreen')
const ScanResultScreen = named(() => import('./screens/scan/ScanResultScreen'), 'ScanResultScreen')
const TeacherDashboard = named(() => import('./screens/teacher/TeacherDashboard'), 'TeacherDashboard')
const Playground = named(() => import('./dev/Playground'), 'Playground')

/** Only lets students with an account through; others go to Welcome. */
function RequireStudent() {
  const student = useAppStore((s) => s.student)
  return student ? <Outlet /> : <Navigate to={ROUTES.welcome} replace />
}

function PageLoading() {
  return (
    <div className="grid min-h-dvh place-items-center">
      <Mascot pose="loading" />
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        {/* Onboarding — Member 4 */}
        <Route path={ROUTES.welcome} element={<WelcomeScreen />} />
        <Route path={ROUTES.language} element={<LanguageScreen />} />
        <Route path={ROUTES.placement} element={<PlacementScreen />} />

        <Route element={<RequireStudent />}>
          <Route path={ROUTES.home} element={<HomeScreen />} />
          <Route path="/lesson/:lessonId" element={<ReaderScreen />} />
          <Route path="/lesson/:lessonId/complete" element={<LessonCompleteScreen />} />
          <Route path={ROUTES.progress} element={<ProgressScreen />} />
          <Route path={ROUTES.profile} element={<ProfileScreen />} />
          <Route path={ROUTES.write} element={<WriteScreen />} />
          <Route path={ROUTES.scan} element={<ScanScreen />} />
          <Route path={ROUTES.scanResult} element={<ScanResultScreen />} />
        </Route>

        {/* No student needed */}
        <Route path={ROUTES.teacher} element={<TeacherDashboard />} />
        <Route path={ROUTES.dev} element={<Playground />} />
        <Route path="*" element={<NotFoundScreen />} />
      </Routes>
    </Suspense>
  )
}
