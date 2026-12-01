import React from 'react';
import { ArrowLeft, ExternalLink, Gift } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { getVisiblePicks, localize, type CreatorPick } from '../data/picks';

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
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const language = i18n.resolvedLanguage ?? i18n.language;
  const picks = picksOverride ?? getVisiblePicks({ language });

  return (
    <section className="w-full max-w-2xl mx-auto p-6 fade-in flex flex-col min-h-[85dvh]">
      <header className="flex justify-between items-center mb-4 gap-4">
        <h1 className="text-3xl serif text-text">{t('picks.title')}</h1>
        <nav aria-label={t('aria.backNavigation')}>
          <button
            onClick={() => navigate(-1)}
            className="text-soft hover:text-accent transition-colors flex items-center gap-2 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="underline underline-offset-4">{t('picks.back')}</span>
          </button>
        </nav>
      </header>

      <p className="text-soft mb-6 leading-relaxed">{t('picks.subtitle')}</p>

      {picks.length === 0 ? (
        <div className="bg-surface/30 p-8 rounded-3xl border border-surface text-center text-soft">
          {t('picks.empty')}
        </div>
      ) : (
        <ul className="space-y-4">
          {picks.map((pick) => (
            <li
              key={pick.id}
              className="bg-surface/30 p-5 rounded-3xl border border-surface flex flex-col gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 shrink-0 rounded-xl bg-accent/15 text-accent flex items-center justify-center border border-accent/30">
                  <Gift className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold tracking-tight text-text">
                    {localize(pick.headline ?? pick.title, language)}
                    {pick.example && (
                      <span className="ml-2 align-middle text-[10px] uppercase tracking-widest text-soft border border-soft/40 rounded-full px-2 py-0.5">
                        {t('picks.exampleBadge')}
                      </span>
                    )}
                  </h2>
                  {pick.headline && (
                    <p className="text-xs uppercase tracking-wide text-accent font-medium mt-0.5">
                      {localize(pick.title, language)}
                    </p>
                  )}
                  {pick.note && (
                    <p className="text-sm text-soft mt-2 leading-relaxed">
                      {withEmphasis(localize(pick.note, language))}
                    </p>
                  )}
                </div>
              </div>
              <a
                href={pick.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-accent text-warm hover:bg-accent/90 transition-all text-sm font-medium shadow-sm"
              >
                <span>{t('picks.open', { store: pick.store })}</span>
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
