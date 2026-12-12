import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import LandingPage from './pages/LandingPage';
import NotFoundPage from './pages/NotFoundPage';
import PrivacyPage from './pages/PrivacyPage';
import UpdatePage from './pages/UpdatePage';
import GuidePage from './pages/GuidePage';
import { GUIDES } from './guides';
import { APP_ROUTES } from './constants';
import { useScrollToTop } from './hooks/useScrollToTop';

interface AppProps {
  /** Opened by the previous version of the Android app, which only gets the notice to update. */
  previousApp: boolean;
  /** How many cards the web version left on this device. */
  cardCount: number;
}

const App: React.FC<AppProps> = ({ previousApp, cardCount }) => {
  const { pathname } = useLocation();
  useScrollToTop();

  const updatePage = <UpdatePage cardCount={cardCount} />;

  return (
    <main className="min-h-dvh w-full flex flex-col bg-warm px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <ErrorBoundary resetKey={pathname}>
        <Routes>
          <Route path={APP_ROUTES.HOME} element={previousApp ? updatePage : <LandingPage cardCount={cardCount} />} />
          <Route path={APP_ROUTES.PRIVACY} element={<PrivacyPage />} />
          {GUIDES.map((guide) => (
            <Route key={guide.id} path={guide.path} element={<GuidePage guide={guide} />} />
          ))}
          <Route path="*" element={previousApp ? updatePage : <NotFoundPage />} />
        </Routes>
      </ErrorBoundary>
    </main>
  );
};

export default App;
