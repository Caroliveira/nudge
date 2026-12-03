import React from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import { t } from '@/text';
import { APP_ROUTES } from '../constants';
import PageHeader from '../components/PageHeader';
import DeckCards from '../components/deck/catalog/DeckCards';

/** Every card, grouped by deck. */
const CatalogPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  // The report used to be a tab here; old links still work.
  if (searchParams.get('view') === 'report') return <Navigate to={APP_ROUTES.REPORT} replace />;

  return (
    <section className="w-full max-w-2xl mx-auto self-start min-h-[calc(100dvh-2rem)] pt-4 pb-6 fade-in">
      <PageHeader title={t('deck.catalog.cards')} />
      <DeckCards />
    </section>
  );
};

export default CatalogPage;
