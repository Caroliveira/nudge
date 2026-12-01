import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { CONTACT_EMAIL } from '../constants';

interface PolicySection {
  title: string;
  body: string;
}

const PrivacyPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const sections = t('privacy.sections', { returnObjects: true }) as PolicySection[];

  return (
    <article className="w-full max-w-2xl mx-auto p-6 fade-in flex flex-col min-h-[85dvh]">
      <header className="flex justify-between items-start mb-2 gap-4">
        <h1 className="text-3xl serif text-text">{t('privacy.title')}</h1>
        <nav aria-label={t('aria.backNavigation')}>
          <button
            onClick={() => navigate(-1)}
            className="text-soft hover:text-accent transition-colors flex items-center gap-2 group mt-2"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="underline underline-offset-4">{t('privacy.back')}</span>
          </button>
        </nav>
      </header>
      <p className="text-xs text-soft mb-6">{t('privacy.updated')}</p>

      <p className="text-text leading-relaxed mb-6">{t('privacy.summary')}</p>

      <div className="space-y-5">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-semibold tracking-tight text-text mb-1">{section.title}</h2>
            <p className="text-sm text-soft leading-relaxed">{section.body}</p>
          </section>
        ))}
        {CONTACT_EMAIL && (
          <section>
            <h2 className="text-lg font-semibold tracking-tight text-text mb-1">{t('privacy.contactTitle')}</h2>
            <p className="text-sm text-soft leading-relaxed">
              {t('privacy.contactBody')}{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent underline underline-offset-4">
                {CONTACT_EMAIL}
              </a>
            </p>
          </section>
        )}
      </div>
    </article>
  );
};

export default PrivacyPage;
