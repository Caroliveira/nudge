import React from 'react';
import { t, tList } from '@/text';
import { CONTACT_EMAIL } from '../constants';
import PageHeader from '../components/PageHeader';
import SiteFooter from '../components/SiteFooter';

interface PolicySection {
  title: string;
  body: string;
}

/** The summary on a card (what most people read), then each section, the contact and the date. */
const PrivacyPage: React.FC = () => {
  const sections = tList<PolicySection[]>('privacy.sections');

  return (
    <article className="w-full max-w-2xl mx-auto pt-4">
      <PageHeader title={t('privacy.title')} />

      <p className="bg-white rounded-2xl shadow-sm p-5 text-text font-medium leading-relaxed mb-7">{t('privacy.summary')}</p>

      <div className="flex flex-col gap-6">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-semibold tracking-tight text-text mb-1.5">{section.title}</h2>
            <p className="text-[15px] text-text/80 leading-relaxed">{section.body}</p>
          </section>
        ))}

        <section>
          <h2 className="text-lg font-semibold tracking-tight text-text mb-1.5">{t('privacy.contactTitle')}</h2>
          <p className="text-[15px] text-text/80 leading-relaxed">
            {t('privacy.contactBody')}{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent underline underline-offset-4">{CONTACT_EMAIL}</a>
          </p>
        </section>

        <p className="text-xs text-soft">{t('privacy.updated')}</p>
      </div>

      <SiteFooter />
    </article>
  );
};

export default PrivacyPage;
