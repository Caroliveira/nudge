import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronRight, Footprints, Heart, House, LucideIcon } from 'lucide-react';
import { t } from '@/text';
import { APP_ROUTES } from '../constants';
import PageHeader from '../components/PageHeader';
import { DECK_COLORS } from '../components/deck/deckConfig';
import { EffortLevel } from '../types';
import { WAYS, wayText } from '../data/ways';

/** A picture for each way, on a tile in one of the deck colours. */
const WAY_ICONS: Record<string, { icon: LucideIcon; color: string }> = {
  home: { icon: House, color: DECK_COLORS[EffortLevel.MEDIUM] },
  study: { icon: BookOpen, color: DECK_COLORS[EffortLevel.LOW] },
  self: { icon: Heart, color: DECK_COLORS[EffortLevel.HIGH] },
  steps: { icon: Footprints, color: 'var(--nudge-ink)' },
};

const WayIcon: React.FC<{ id: string }> = ({ id }) => {
  const { icon: Icon, color } = WAY_ICONS[id];
  return (
    <span
      className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
      style={{ background: `color-mix(in srgb, ${color} 22%, white)`, color: `color-mix(in srgb, ${color} 55%, #1f2622)` }}
      aria-hidden="true"
    >
      <Icon className="w-6 h-6" strokeWidth={2.2} />
    </span>
  );
};

/** "Como eu uso": sits on the top border of the box it marks (the box needs `relative`). */
export const CreatorBadge: React.FC = () => (
  <span className="absolute -top-2.5 left-4 text-[10px] font-semibold uppercase tracking-widest leading-none text-white bg-accent rounded-full px-2.5 py-1.5 shadow-sm">
    {t('ways.creator')}
  </span>
);

/** "Jeitos de usar": the list of example decks. */
const WaysPage: React.FC = () => (
  <section className="w-full max-w-2xl mx-auto self-start min-h-[calc(100dvh-2rem)] pt-4 pb-6 fade-in flex flex-col">
    <PageHeader title={t('ways.title')} />
    <p className="text-soft leading-relaxed mb-6 -mt-2">{t('ways.subtitle')}</p>

    <ul className="flex flex-col gap-3">
      {WAYS.map((way) => (
        <li key={way.id}>
          <Link
            to={`${APP_ROUTES.WAYS}/${way.id}`}
            className={`relative flex items-center gap-3 bg-white rounded-2xl shadow-sm p-3.5 hover:bg-surface/30 transition-colors ${
              way.creator ? 'border-2 border-accent mt-2 mb-1' : ''
            }`}
          >
            {way.creator && <CreatorBadge />}
            <WayIcon id={way.id} />
            <span className="flex-1 min-w-0">
              <span className="block font-semibold text-text leading-snug">{wayText(way, 'title')}</span>
              <span className="block text-sm text-soft mt-0.5">{wayText(way, 'description')}</span>
            </span>
            <ChevronRight className="shrink-0 w-5 h-5 text-soft" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default WaysPage;
