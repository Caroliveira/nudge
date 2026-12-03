import React from 'react';
import { t } from '@/text';
import PageHeader from '../components/PageHeader';
import DeckReport from '../components/deck/catalog/DeckReport';

/** What was done today, the streak and how full each deck is. */
const ReportPage: React.FC = () => (
  <section className="w-full max-w-2xl mx-auto self-start min-h-[calc(100dvh-2rem)] pt-4 pb-6 fade-in">
    <PageHeader title={t('report.title')} />
    <DeckReport />
  </section>
);

export default ReportPage;
