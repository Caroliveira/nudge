import React, { useMemo, useState } from 'react';
import { Check, ChevronDown, Plus, Search } from 'lucide-react';
import { t } from '@/text';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../../store/useStore';
import { useTaskActions } from '../../../hooks/useTaskActions';
import { useCatalogFilter } from '../../../hooks/useCatalogFilter';
import { APP_ROUTES } from '../../../constants';
import { EffortLevel, Task } from '../../../types';
import { DECK_COLORS, DECK_KEYS, DECK_LEVELS } from '../deckConfig';
import ComposerSheet, { ComposerTarget } from '../ComposerSheet';
import { TITLE_MAX } from './DeckComposer';
import {
  CARD_FILTERS, CardFilter, CardState, daysSinceDone, getCardState, matchesFilter, normalizeText, recurrenceText,
} from './deckCatalogUtils';

/** Cards shown per deck before "Ver mais". */
const PREVIEW = 5;
/** A search turned into a card title: trimmed, first letter up, within the title limit. */
const newTitle = (query: string) => {
  const q = query.trim().slice(0, TITLE_MAX);
  return q.charAt(0).toUpperCase() + q.slice(1);
};
const STATE_ORDER: Record<CardState['kind'], number> = { deck: 0, today: 1, waiting: 2, out: 3 };

/**
 * Every card, by deck. Each deck opens with its back (name, cards in the deck, "+" to add one) that stays on
 * top while its cards scroll; long decks show a few cards and a "Ver mais". Filters and a search sit in one line.
 */
const DeckCards: React.FC = () => {
  const navigate = useNavigate();
  const tasks = useStore((state) => state.tasks);
  const { toggleTask, restoreTask, doAgain } = useTaskActions();
  const { sortedTasks } = useCatalogFilter(tasks);

  const [sheet, setSheet] = useState<ComposerTarget | null>(null);
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [filter, setFilter] = useState<CardFilter>('all');
  const [closed, setClosed] = useState<Partial<Record<EffortLevel, boolean>>>({});
  const [expanded, setExpanded] = useState<Partial<Record<EffortLevel, boolean>>>({});
  const [highlight, setHighlight] = useState<string | null>(null);

  const filtering = filter !== 'all' || query.trim() !== '';

  const visible = useMemo(() => {
    const q = normalizeText(query);
    return sortedTasks
      .filter((task) => normalizeText(task.title).includes(q) && matchesFilter(task, filter))
      .map((task) => ({ task, state: getCardState(task) }))
      .sort((a, b) => STATE_ORDER[a.state.kind] - STATE_ORDER[b.state.kind]);
  }, [sortedTasks, query, filter]);

  // A card just written or edited: its deck opens, filters clear and the card flashes in place.
  const showCard = (id: string, level: EffortLevel) => {
    setSheet(null);
    setHighlight(id);
    setClosed((prev) => ({ ...prev, [level]: false }));
    setFilter('all');
    setQuery('');
    setSearching(false);
    requestAnimationFrame(() => {
      document.querySelector(`[data-card-id="${id}"]`)?.scrollIntoView?.({ block: 'center', behavior: 'smooth' });
    });
  };

  const toggleSearch = () => {
    if (searching) setQuery('');
    setSearching(!searching);
  };

  const card = ({ task, state }: { task: Task; state: CardState }) => {
    const isAway = state.kind === 'waiting' || state.kind === 'out';
    const [recKey, recOptions] = recurrenceText(task);
    const color = DECK_COLORS[task.level];
    return (
      <li
        key={task.id}
        data-testid="deck-card"
        data-card-id={task.id}
        className={`flex items-center gap-3 rounded-xl border-t-[5px] pl-4 pr-2.5 py-2.5 ${
          isAway ? 'bg-white/50' : 'bg-white shadow-sm'
        } ${highlight === task.id ? 'deck-flash' : ''}`}
        style={{ borderTopColor: isAway ? `color-mix(in srgb, ${color} 45%, var(--nudge-warm))` : color }}
      >
        <button
          type="button"
          onClick={() => setSheet({ kind: 'edit', task })}
          className="flex-1 min-w-0 text-left cursor-pointer"
        >
          <span className={`block font-semibold leading-snug ${isAway ? 'text-soft' : 'text-text'}`}>{task.title}</span>
          <span className="block text-xs text-soft mt-0.5">
            {t(recKey, recOptions)}
            {state.kind === 'deck' && task.lastCompletedAt !== undefined &&
              ` · ${t('deck.catalog.lastDone', { count: daysSinceDone(task) })}`}
            {state.kind === 'today' && ` · ${t('deck.catalog.doneToday')}`}
            {state.kind === 'waiting' && ` · ${t('deck.returns', { count: state.days })}`}
            {state.kind === 'out' && ` · ${t('deck.catalog.outOfPlay')}`}
          </span>
        </button>
        {isAway && (
          <button
            type="button"
            onClick={() => restoreTask(task.id)}
            aria-label={t('deck.catalog.putBackLabel', { title: task.title })}
            className="shrink-0 text-xs font-semibold text-text bg-surface hover:bg-surface/70 rounded-full px-3 py-2 whitespace-nowrap transition-colors cursor-pointer"
          >
            {t('deck.catalog.putBack')}
          </button>
        )}
        {/* Away cards: the check is "done again today"; the earlier time stays and undoing today brings it back. */}
        <button
          type="button"
          onClick={() => (isAway ? doAgain(task.id) : toggleTask(task.id))}
          aria-pressed={state.kind === 'today'}
          aria-label={t(
            state.kind === 'today' ? 'deck.catalog.undo' : isAway ? 'deck.catalog.doAgain' : 'deck.catalog.complete',
            { title: task.title },
          )}
          className={`shrink-0 w-9 h-9 rounded-full border-2 flex items-center justify-center transition-colors cursor-pointer ${state.kind === 'today'
            ? 'bg-success border-success text-white'
            : 'bg-white border-surface text-transparent hover:border-success hover:text-success'}`}
        >
          <Check className="w-4 h-4" strokeWidth={3} aria-hidden="true" />
        </button>
      </li>
    );
  };

  const decks = DECK_LEVELS.map((level) => {
    const levelKey = DECK_KEYS[level];
    const name = t(`deck.level.${levelKey}`);
    const all = tasks.filter((task) => task.level === level);
    const cards = visible.filter(({ task }) => task.level === level);
    if (filtering && cards.length === 0) return null;

    const isClosed = !!closed[level];
    const isOpenAll = filtering || !!expanded[level];
    const shown = isOpenAll ? cards : cards.slice(0, PREVIEW);
    const hidden = cards.length - shown.length;
    const color = { '--c': DECK_COLORS[level] } as React.CSSProperties;

    return (
      <section key={level} className="flex flex-col gap-2 isolate" style={color}>
        {/* The deck's back stays on top while its cards scroll by. */}
        <div className="sticky top-0 z-10 bg-warm pt-1">
          <div className="relative">
            <button
              type="button"
              aria-expanded={!isClosed}
              data-deck-banner={level}
              onClick={() => setClosed((prev) => ({ ...prev, [level]: !isClosed }))}
              className="deck-banner w-full h-14 rounded-2xl flex items-center justify-between pl-3 pr-16 text-left cursor-pointer"
            >
              <span className="flex items-center gap-2 text-lg font-bold tracking-tight">
                <ChevronDown className={`w-5 h-5 transition-transform ${isClosed ? '-rotate-90' : ''}`} aria-hidden="true" />
                {name}
              </span>
              <span className="text-sm font-semibold opacity-85">{t('deck.catalog.cardCount', { count: all.length })}</span>
            </button>
            <button
              type="button"
              onClick={() => setSheet({ kind: 'new', level })}
              aria-label={t('deck.catalog.addTo', { deck: name })}
              className="deck-banner-add absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        {!isClosed && (
          <>
            {all.length === 0 && !filtering ? (
              // The "+" on the deck's back is the one way to put a card in.
              <p className="text-sm text-soft px-2 py-1">{t('deck.catalog.emptyDeck')}</p>
            ) : (
              <ul className="flex flex-col gap-1.5 px-1">{shown.map(card)}</ul>
            )}
            {!filtering && cards.length > PREVIEW && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => ({ ...prev, [level]: !prev[level] }))}
                className="self-center rounded-full bg-surface px-4 py-2 text-sm font-semibold text-text cursor-pointer"
              >
                {hidden > 0 ? t('deck.catalog.showMore', { count: hidden }) : t('deck.catalog.showLess')}
              </button>
            )}
          </>
        )}
      </section>
    );
  });

  return (
    <div className="flex flex-col gap-4 pb-4">
      <div className="flex items-center" role="group" aria-label={t('deck.catalog.filterLabel')}>
        {CARD_FILTERS.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className={`rounded-full px-2.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
              filter === key ? 'bg-accent text-warm' : 'text-soft hover:text-text'
            }`}
          >
            {t(`deck.catalog.filter.${key}`)}
          </button>
        ))}
        <button
          type="button"
          onClick={toggleSearch}
          aria-expanded={searching}
          aria-label={t('deck.catalog.search')}
          className={`ml-auto shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            searching ? 'bg-surface text-text' : 'text-soft hover:text-text'
          }`}
        >
          <Search className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {searching && (
        <label className="flex items-center gap-2 bg-surface rounded-xl px-3 -mt-2 focus-within:outline-2 focus-within:outline-accent">
          <Search className="w-4 h-4 text-soft" aria-hidden="true" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('deck.catalog.search')}
            aria-label={t('deck.catalog.search')}
            className="w-full bg-transparent py-2.5 text-text placeholder:text-soft outline-none"
          />
        </label>
      )}

      <div className="flex flex-col gap-5">{decks}</div>
      {filtering && visible.length === 0 && (
        query.trim() ? (
          // Searched for a card that isn't there: write it, with the search as its title.
          <div className="flex flex-col items-center gap-3 py-4">
            <p className="text-sm text-soft text-center">{t('deck.catalog.noMatch', { query: query.trim() })}</p>
            <button
              type="button"
              onClick={() => setSheet({ kind: 'new', level: EffortLevel.LOW, title: newTitle(query) })}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent text-warm px-4 py-2.5 text-sm font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
              {t('deck.catalog.create', { title: newTitle(query) })}
            </button>
          </div>
        ) : (
          <p className="text-sm text-soft text-center py-4">{t('deck.catalog.noCards')}</p>
        )
      )}

      {tasks.length === 0 && (
        <p className="text-sm text-soft text-center">
          {t('catalog.empty.quickImportBefore')}
          <button
            type="button"
            onClick={() => navigate(APP_ROUTES.SETTINGS)}
            className="underline underline-offset-4 hover:text-accent transition-colors"
          >
            {t('catalog.empty.quickImportLink')}
          </button>
          {t('catalog.empty.quickImportAfter')}
        </p>
      )}

      <ComposerSheet
        target={sheet}
        onClose={() => setSheet(null)}
        onSaved={showCard}
        flyTo={(level, id) =>
          document.querySelector(`[data-card-id="${id}"]`) ?? document.querySelector(`[data-deck-banner="${level}"]`)}
      />
    </div>
  );
};

export default DeckCards;
