import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ElectionProvider } from './context/ElectionContext';
import AppLayout from './layouts/AppLayout';
import ScrollToTop from './components/ui/ScrollToTop';

const HomePage = lazy(() => import('./pages/HomePage'));
const ExplorePage = lazy(() => import('./pages/ExplorePage'));
const StepDetailPage = lazy(() => import('./pages/StepDetailPage'));
const ScenariosPage = lazy(() => import('./pages/ScenariosPage'));
const HelpPage = lazy(() => import('./pages/HelpPage'));

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ElectionProvider>
        <Suspense fallback={null}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/explore/:stepId" element={<StepDetailPage />} />
              <Route path="/scenarios" element={<ScenariosPage />} />
              <Route path="/help" element={<HelpPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </ElectionProvider>
    </BrowserRouter>
  );
}
