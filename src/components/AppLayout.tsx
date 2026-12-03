import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GalleryVerticalEnd, Settings } from 'lucide-react';
import { t } from '@/text';
import { APP_ROUTES } from '../constants';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const location = useLocation();
  const routesWithoutGear: string[] = [APP_ROUTES.SETTINGS, APP_ROUTES.PICKS, APP_ROUTES.PRIVACY];
  const isSettingsPage = routesWithoutGear.includes(location.pathname);

  return (
    <main className="min-h-dvh w-full flex flex-col items-center justify-center bg-warm px-4 py-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] select-none overflow-x-clip relative">
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-30 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-surface rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-surface rounded-full blur-3xl" />
      </div>

      {!isSettingsPage && (
        <nav aria-label={t('aria.appNavigation')} className="absolute top-6 right-6 z-50 flex items-center gap-1">
          {location.pathname !== APP_ROUTES.CATALOG && (
            <Link
              to={APP_ROUTES.CATALOG}
              className="p-2 text-soft hover:text-accent transition-colors rounded-full hover:bg-surface/50"
              aria-label={t('taskCatalog')}
              title={t('taskCatalog')}
            >
              <GalleryVerticalEnd className="w-6 h-6" aria-hidden="true" />
            </Link>
          )}
          <Link
            to={APP_ROUTES.SETTINGS}
            className="p-2 text-soft hover:text-accent transition-colors rounded-full hover:bg-surface/50"
            aria-label={t('aria.settings')}
            title={t('aria.settings')}
          >
            <Settings className="w-6 h-6" aria-hidden="true" />
          </Link>
        </nav>
      )}

      <div className="z-10 w-full max-w-4xl flex items-center justify-center">
        {children}
      </div>
    </main>
  );
};

export default AppLayout;
