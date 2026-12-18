/**
 * Router — owned by Member 1. Member 4 never edits this file: every screen already has a route.
 * Students without an account are sent to the onboarding flow (welcome → language → placement).
 */
import { Navigate, Outlet, Route, Routes } from 'react-router'
import { Playground } from './dev/Playground'
import { HomeScreen } from './screens/home/HomeScreen'
import { ReaderScreen } from './screens/learn/ReaderScreen'
import { NotFoundScreen } from './screens/NotFoundScreen'
import { LanguageScreen } from './screens/onboarding/LanguageScreen'
import { LessonCompleteScreen } from './screens/onboarding/LessonCompleteScreen'
import { PlacementScreen } from './screens/onboarding/PlacementScreen'
import { WelcomeScreen } from './screens/onboarding/WelcomeScreen'
import { ProfileScreen } from './screens/profile/ProfileScreen'
import { ProgressScreen } from './screens/progress/ProgressScreen'
import { ScanScreen } from './screens/scan/ScanScreen'
import { TeacherDashboard } from './screens/teacher/TeacherDashboard'
import { WriteScreen } from './screens/write/WriteScreen'
import { ROUTES } from './routes'
import { useAppStore } from './store/useAppStore'

/** Only lets students with an account through; others go to Welcome. */
function RequireStudent() {
  const student = useAppStore((s) => s.student)
  return student ? <Outlet /> : <Navigate to={ROUTES.welcome} replace />
}

export default function App() {
  return (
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
      </Route>

      {/* No student needed */}
      <Route path={ROUTES.teacher} element={<TeacherDashboard />} />
      <Route path={ROUTES.dev} element={<Playground />} />
      <Route path="*" element={<NotFoundScreen />} />
    </Routes>
  )
}
