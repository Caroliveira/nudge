import React from 'react';
import { Link } from 'react-router-dom';
import { t } from '@/text';
import { APP_ROUTES, CONTACT_EMAIL } from '../constants';
import { GUIDES } from '../guides';

const linkClass = 'py-1 hover:text-accent underline underline-offset-4';

/** The guides on top (every open page links to them), then privacy and the contact. */
const SiteFooter: React.FC = () => (
  <footer className="flex flex-col items-center gap-2 py-8 text-sm text-soft">
    <nav aria-label={t('footer.guides')} className="flex flex-wrap justify-center gap-x-4 gap-y-1">
      {GUIDES.map((guide) => (
        <Link key={guide.id} to={guide.path} className={linkClass}>
          {t(`guides.${guide.id}.link`)}
        </Link>
      ))}
    </nav>
    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
      <Link to={APP_ROUTES.PRIVACY} className={linkClass}>
        {t('footer.privacy')}
      </Link>
      {/* Hidden where the links no longer fit on one line. */}
      <span className="w-1 h-1 rounded-full bg-soft max-[359px]:hidden" aria-hidden="true" />
      <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
        {CONTACT_EMAIL}
      </a>
    </div>
  </footer>
);

export default SiteFooter;
