import React from 'react';
import { Link } from 'react-router-dom';
import { t } from '@/text';
import { APP_ROUTES, CONTACT_EMAIL } from '../constants';

const SiteFooter: React.FC = () => (
  <footer className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 py-8 text-sm text-soft">
    <Link to={APP_ROUTES.PRIVACY} className="py-1 hover:text-accent underline underline-offset-4">
      {t('footer.privacy')}
    </Link>
    {/* Hidden where the links no longer fit on one line. */}
    <span className="w-1 h-1 rounded-full bg-soft max-[359px]:hidden" aria-hidden="true" />
    <a href={`mailto:${CONTACT_EMAIL}`} className="py-1 hover:text-accent underline underline-offset-4">
      {CONTACT_EMAIL}
    </a>
  </footer>
);

export default SiteFooter;
