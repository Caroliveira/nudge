import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { t } from '@/text';
import { APP_ROUTES } from '../constants';

interface PageHeaderProps {
  title: string;
  /** Where the arrow goes; the home by default. */
  backTo?: string;
  /** Pages under the settings have no icons on the top right, so the title can use the full line. */
  withIcons?: boolean;
}

/** One line on top of a page: an arrow back and the page title. Leaves room for the icons on the top right. */
const PageHeader: React.FC<PageHeaderProps> = ({ title, backTo = APP_ROUTES.HOME, withIcons = true }) => (
  <header className={`flex items-center gap-1 mb-5 ${withIcons ? 'pr-24' : ''}`}>
    <Link
      to={backTo}
      aria-label={t('catalog.back')}
      className="-ml-2 p-2 rounded-full text-soft hover:text-accent hover:bg-surface/50 transition-colors"
    >
      <ArrowLeft className="w-6 h-6" aria-hidden="true" />
    </Link>
    <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
  </header>
);

export default PageHeader;
