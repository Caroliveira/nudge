import React from 'react';
import { Mail } from 'lucide-react';
import { t, tList } from '@/text';
import { APP_ROUTES, CONTACT_EMAIL } from '../constants';
import PageHeader from '../components/PageHeader';
import SettingsRow, { SettingsGroup } from '../components/SettingsRow';

interface PolicySection {
  title: string;
  body: string;
}

/** The summary on a card (what most people read), then each section, the contact and the date. */
const PrivacyPage: React.FC = () => {
  const sections = tList<PolicySection[]>('privacy.sections');

  return (
    <article className="w-full max-w-2xl mx-auto self-start min-h-[calc(100dvh-2rem)] pt-4 pb-6 fade-in flex flex-col">
      <PageHeader title={t('privacy.title')} backTo={APP_ROUTES.SETTINGS} withIcons={false} />

      <p className="bg-white rounded-2xl shadow-sm p-5 text-text font-medium leading-relaxed mb-7">{t('privacy.summary')}</p>

      <div className="flex flex-col gap-6">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-semibold tracking-tight text-text mb-1.5">{section.title}</h2>
            <p className="text-[15px] text-text/80 leading-relaxed">{section.body}</p>
          </section>
        ))}

        {CONTACT_EMAIL && (
          <SettingsGroup title={t('privacy.contactTitle')}>
            <li>
              <SettingsRow icon={Mail} title={CONTACT_EMAIL} description={t('privacy.contactBody')} href={`mailto:${CONTACT_EMAIL}`} />
            </li>
          </SettingsGroup>
        )}

        <p className="text-xs text-soft">{t('privacy.updated')}</p>
      </div>
    </article>
  );
};

export default PrivacyPage;
