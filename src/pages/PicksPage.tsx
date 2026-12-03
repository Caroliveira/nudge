import React from 'react';
import { ExternalLink } from 'lucide-react';
import { t } from '@/text';
import { APP_ROUTES } from '../constants';
import PageHeader from '../components/PageHeader';
import { getVisiblePicks, type CreatorPick } from '../data/picks';

/** Renders `**text**` as bold. Everything stays plain React text, so nothing is parsed as HTML. */
const withEmphasis = (text: string): React.ReactNode[] =>
  text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-text">
        {part}
      </strong>
    ) : (
      part
    ),
  );

interface PicksPageProps {
  picks?: CreatorPick[];
}

const PicksPage: React.FC<PicksPageProps> = ({ picks: picksOverride }) => {
  const picks = picksOverride ?? getVisiblePicks();

  return (
    <section className="w-full max-w-2xl mx-auto self-start min-h-[calc(100dvh-2rem)] pt-4 pb-6 fade-in flex flex-col">
      <PageHeader title={t('picks.title')} backTo={APP_ROUTES.SETTINGS} withIcons={false} />

      <p className="text-soft leading-relaxed mb-6 -mt-2">
        {t('picks.subtitle')} {t('picks.shortDisclosure')}
      </p>

      {picks.length === 0 ? (
        <p className="bg-white rounded-2xl shadow-sm p-6 text-center text-soft">{t('picks.empty')}</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {picks.map((pick) => (
            <li key={pick.id} className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-3">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-text leading-snug">
                  {pick.headline ?? pick.title}
                  {pick.example && (
                    <span className="ml-2 align-middle text-[10px] uppercase tracking-widest text-soft border border-soft/40 rounded-full px-2 py-0.5">
                      {t('picks.exampleBadge')}
                    </span>
                  )}
                </h2>
                {pick.headline && <p className="text-sm text-soft mt-0.5">{pick.title}</p>}
                {pick.note && (
                  <p className="text-sm text-text/80 mt-3 leading-relaxed">{withEmphasis(pick.note)}</p>
                )}
              </div>
              <a
                href={pick.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-warm hover:bg-accent/90 transition-colors text-sm font-medium"
              >
                <span>{t(pick.storeIsMasculine ? 'picks.openMasc' : 'picks.open', { store: pick.store })}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span className="sr-only">{t('picks.opensInNewTab')}</span>
              </a>
            </li>
          ))}
        </ul>
      )}

      <p className="text-xs text-soft mt-8 leading-relaxed">{t('picks.disclosure')}</p>
    </section>
  );
};

export default PicksPage;
