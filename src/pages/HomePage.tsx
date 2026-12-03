import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/useStore';
import { useTaskAvailability } from '../hooks/useTaskAvailability';
import EffortSelector from '../components/EffortSelector';
import TotalVictory from '../components/TotalVictory';
import { APP_ROUTES } from '../constants';
import AddFirstTask from '@/components/AddFirstTask';
import DeckHome from '@/components/deck/DeckHome';

const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const { tasks, uiVariant } = useStore();
  const { totalIncomplete } = useTaskAvailability();

  if (tasks.length === 0) return <AddFirstTask />;

  if (uiVariant === 'deck') return <DeckHome />;

  if (totalIncomplete === 0) return <TotalVictory />;

  return (
    <section className="w-full flex flex-col items-center short:pt-14">
      <EffortSelector />
      <nav aria-label={t('aria.catalogNavigation')}>
        <Link
          to={APP_ROUTES.CATALOG}
          className="mt-12 short:mt-6 text-soft hover:text-accent transition-colors flex items-center gap-2 group"
        >
          <span className="w-8 h-px bg-soft group-hover:bg-accent transition-colors" />
          {t('taskCatalog')}
          <span className="w-8 h-px bg-soft group-hover:bg-accent transition-colors" />
        </Link>
      </nav>

      <footer className="fixed bottom-8 short:static short:mt-6 text-center w-full z-10">
        <p className="text-xs text-soft uppercase tracking-widest font-medium">
          {t('footerQuote')}
        </p>
      </footer>
    </section>
  );
};

export default HomePage;
