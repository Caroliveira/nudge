import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { t } from '@/text';
import { APP_ROUTES } from '../constants';
import PageHeader from '../components/PageHeader';
import { useStore } from '../store/useStore';
import { DECK_COLORS, DECK_KEYS, DECK_LEVELS } from '../components/deck/deckConfig';
import { recurrenceText } from '../components/deck/catalog/deckCatalogUtils';
import { findWay, isInDeck, Way, wayCardTitle, wayTasks, wayText } from '../data/ways';
import NotFoundPage from './NotFoundPage';
import { CreatorBadge } from './WaysPage';

/**
 * One way of using the decks: its example cards by energy, every one chosen at first. A tap takes a card out
 * or puts it back; cards already in the deck (same title) are left out. The button puts the chosen ones in.
 */
const WayCards: React.FC<{ way: Way }> = ({ way }) => {
  const navigate = useNavigate();
  const tasks = useStore((state) => state.tasks);
  const addTasks = useStore((state) => state.addTasks);

  const inDeck = way.cards.filter((card) => isInDeck(tasks, wayCardTitle(way, card))).map((card) => card.key);
  const [chosen, setChosen] = useState<string[]>(() => way.cards.map((card) => card.key).filter((key) => !inDeck.includes(key)));

  const toggle = (key: string) =>
    setChosen((keys) => (keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key]));

  const add = () => {
    addTasks(wayTasks(way, chosen.filter((key) => !inDeck.includes(key))));
    navigate(APP_ROUTES.HOME);
  };

  return (
    <section className="w-full max-w-2xl mx-auto self-start min-h-[calc(100dvh-2rem)] pt-4 pb-6 fade-in flex flex-col">
      <PageHeader title={wayText(way, 'title')} backTo={APP_ROUTES.WAYS} />
      <p className="text-soft leading-relaxed mb-1 -mt-2">{wayText(way, 'description')}</p>
      <p className="text-sm text-soft mb-5">{t('ways.pickHint')}</p>

      <div className="flex flex-col gap-3">
        {DECK_LEVELS.map((level) => (
          <section
            key={level}
            aria-labelledby={`way-${level}`}
            className="rounded-2xl p-2.5 pt-2 shadow-sm"
            style={{ background: DECK_COLORS[level] }}
          >
            <h2 id={`way-${level}`} className="text-sm font-bold text-ink/80 px-1 mb-1.5">{t(`deck.level.${DECK_KEYS[level]}`)}</h2>
            <ul className="flex flex-col gap-1.5">
              {way.cards.filter((card) => card.level === level).map((card) => {
                const title = wayCardTitle(way, card);
                const already = inDeck.includes(card.key);
                const on = !already && chosen.includes(card.key);
                const [recKey, recOptions] = recurrenceText({ recurrenceUnit: card.every?.[1] ?? 'none', recurrenceInterval: card.every?.[0] });
                return (
                  <li key={card.key}>
                    <button
                      type="button"
                      onClick={() => toggle(card.key)}
                      disabled={already}
                      aria-pressed={on}
                      className="w-full flex items-center gap-2.5 bg-white rounded-xl px-3 py-2.5 text-left cursor-pointer disabled:cursor-default transition-opacity"
                    >
                      <span
                        className={`shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${
                          on ? 'bg-accent border-accent text-white' : 'border-surface text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      </span>
                      <span className={`flex-1 min-w-0 font-semibold leading-snug truncate ${on ? 'text-text' : 'text-soft line-through decoration-soft/50'}`}>
                        {title}
                      </span>
                      <span className="shrink-0 text-xs text-soft">{already ? t('ways.inDeck') : t(recKey, recOptions)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {way.creator ? (
        // The creator's own words: framed, with "Como eu uso" on the frame instead of "Dica".
        <p className="relative mt-6 text-sm text-text leading-relaxed bg-white rounded-xl px-3.5 pt-4 pb-3 border-2 border-accent">
          <CreatorBadge />
          {wayText(way, 'tip')}
        </p>
      ) : (
        <p className="mt-4 text-sm text-soft leading-relaxed bg-white rounded-xl px-3.5 py-3 border-l-4 border-accent">
          <b className="font-semibold text-text">{t('ways.tip')}:</b> {wayText(way, 'tip')}
        </p>
      )}

      <div className="sticky bottom-0 pt-4 pb-1 mt-auto bg-gradient-to-t from-warm via-warm to-transparent">
        <button
          type="button"
          onClick={add}
          disabled={chosen.length === 0}
          className="w-full rounded-full bg-accent text-white font-semibold py-3.5 hover:bg-accent/90 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-default"
        >
          {chosen.length === 0 ? t('ways.addNone') : t('ways.add', { count: chosen.length })}
        </button>
      </div>
    </section>
  );
};

/** "/ways/:id": one way, or "not found" for an unknown one. */
const WayPage: React.FC = () => {
  const way = findWay(useParams().id);
  return way ? <WayCards key={way.id} way={way} /> : <NotFoundPage />;
};

export default WayPage;
