import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import ErrorBoundary from './components/ErrorBoundary';
const HomePage = lazy(() => import('./pages/HomePage'));
const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const ReportPage = lazy(() => import('./pages/ReportPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const PicksPage = lazy(() => import('./pages/PicksPage'));
const WaysPage = lazy(() => import('./pages/WaysPage'));
const WayPage = lazy(() => import('./pages/WayPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
import { APP_ROUTES } from './constants';
import { useStore } from './store/useStore';
import { useScrollToTop } from './hooks/useScrollToTop';

const App: React.FC = () => {
  const { refreshRecurringTasks } = useStore();
  const location = useLocation();
  useScrollToTop();

  useEffect(() => {
    refreshRecurringTasks();
  }, [refreshRecurringTasks]);

  return (
    <AppLayout>
      <ErrorBoundary resetKey={location.pathname}>
        <Suspense fallback={<div className="flex h-full items-center justify-center p-4">Carregando...</div>}>
          <Routes>
            <Route path={APP_ROUTES.HOME} element={<HomePage />} />
            <Route path={APP_ROUTES.CATALOG} element={<CatalogPage />} />
            <Route path={APP_ROUTES.REPORT} element={<ReportPage />} />
            <Route path={APP_ROUTES.SETTINGS} element={<SettingsPage />} />
            <Route path={APP_ROUTES.PICKS} element={<PicksPage />} />
            <Route path={APP_ROUTES.WAYS} element={<WaysPage />} />
            <Route path={`${APP_ROUTES.WAYS}/:id`} element={<WayPage />} />
            <Route path={APP_ROUTES.PRIVACY} element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </AppLayout>
  );
};

export default App;
