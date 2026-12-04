import React from 'react';
import { ArrowRight } from 'lucide-react';
import { t } from '@/text';
import { handoffUrl, migrationCode, savedCardCount } from '../utils/migration';

interface MigratePageProps {
  /** The saved store, read before the rest of the app could change it. */
  saved: string | null;
  hash: string;
  /** Where the hand-off goes; the browser's location by default. */
  go?: (url: string) => void;
}

/**
 * The bridge to the native app during its test: it shows how many cards this device keeps and, on a tap,
 * hands them to the app. Rendered on its own (no layout, no store), so nothing writes over the data first.
 */
const MigratePage: React.FC<MigratePageProps> = ({ saved, hash, go = (url) => window.location.assign(url) }) => {
  const code = migrationCode(hash);
  const count = savedCardCount(saved);

  let body: React.ReactNode;
  if (!code) {
    body = <p className="text-soft text-balance">{t('migrate.openFromApp')}</p>;
  } else if (!saved || count === 0) {
    body = (
      <>
        <p className="text-soft text-balance">{t('migrate.nothing')}</p>
        <p className="text-soft text-sm text-balance">{t('migrate.closeTab')}</p>
      </>
    );
  } else {
    body = (
      <>
        <p className="text-soft text-balance">{t('migrate.found', { count })}</p>
        <button
          type="button"
          onClick={() => go(handoffUrl(code, saved))}
          className="inline-flex items-center gap-2 py-4 px-8 bg-accent text-warm rounded-full text-lg font-medium shadow-sm active:scale-95 transition-transform cursor-pointer"
        >
          {t('migrate.bring', { count })}
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </>
    );
  }

  return (
    <main className="min-h-dvh w-full flex flex-col items-center justify-center gap-6 bg-warm px-6 text-center">
      <h1 className="text-[1.7rem] leading-tight text-ink font-semibold tracking-tight text-balance">{t('migrate.title')}</h1>
      {body}
    </main>
  );
};

export default MigratePage;
