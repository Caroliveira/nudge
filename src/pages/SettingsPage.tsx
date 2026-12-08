import React from 'react';
import { Gift, Lightbulb, ShieldCheck } from 'lucide-react';
import { t } from '@/text';
import { APP_ROUTES } from '../constants';
import { getVisiblePicks } from '../data/picks';
import CsvExport from '@/components/CsvExport';
import CsvImport from '@/components/CsvImport';
import HomeViewSetting from '@/components/HomeViewSetting';
import PageHeader from '@/components/PageHeader';
import ResetData from '@/components/ResetData';
import SettingsRow, { SettingsGroup } from '@/components/SettingsRow';

/** Short lists: what the home screen shows, what can be done with the cards, and about the app. */
const SettingsPage: React.FC = () => {
  const hasPicks = getVisiblePicks().length > 0;

  return (
    <section className="w-full max-w-2xl mx-auto self-start min-h-[calc(100dvh-2rem)] pt-4 pb-6 fade-in flex flex-col">
      <PageHeader title={t('settings.title')} withIcons={false} />

      <div className="flex flex-col gap-6">
        <HomeViewSetting />

        <SettingsGroup title={t('settings.cards')}>
          <li>
            <SettingsRow icon={Lightbulb} title={t('settings.ways.title')} description={t('settings.ways.description')} to={APP_ROUTES.WAYS} />
          </li>
          <CsvExport />
          <CsvImport />
          <ResetData />
        </SettingsGroup>

        <SettingsGroup title={t('settings.about')}>
          {hasPicks && (
            <li>
              <SettingsRow icon={Gift} title={t('settings.picks.title')} description={t('settings.picks.description')} to={APP_ROUTES.PICKS} />
            </li>
          )}
          <li>
            <SettingsRow icon={ShieldCheck} title={t('settings.privacyLink')} to={APP_ROUTES.PRIVACY} />
          </li>
        </SettingsGroup>

        <p className="text-center text-xs text-subtle">{t('settings.version', { version: __APP_VERSION__ })}</p>
      </div>
    </section>
  );
};

export default SettingsPage;
