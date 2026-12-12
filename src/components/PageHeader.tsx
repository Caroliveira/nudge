import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { t } from '@/text';
import { APP_ROUTES } from '../constants';

/** The top of a page: an arrow back to the start, level with the first line of the title. */
const PageHeader: React.FC<{ title: string }> = ({ title }) => (
  <header className="flex items-start gap-1 mb-5">
    <Link
      to={APP_ROUTES.HOME}
      aria-label={t('back')}
      className="-ml-2 -mt-1 p-2 shrink-0 rounded-full text-soft hover:text-accent hover:bg-surface/50 transition-colors"
    >
      <ArrowLeft className="w-6 h-6" aria-hidden="true" />
    </Link>
    <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
  </header>
);

export default PageHeader;
