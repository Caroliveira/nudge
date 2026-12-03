import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { isToday } from 'date-fns';
import { t } from '@/text';
import { useStore } from '../../../store/useStore';
import { useCatalogStats } from '../../../hooks/useCatalogStats';
import { useTaskActions } from '../../../hooks/useTaskActions';
import { Task } from '../../../types';
import { DECK_COLORS, DECK_KEYS, DECK_LEVELS } from '../deckConfig';
import { dailyIdeal, recurrenceText } from './deckCatalogUtils';

/** Cards listed in "Today" before a "Ver mais". */
const TODAY_MAX_CARDS = 5;

const Panel: React.FC<{ title: string; aside?: React.ReactNode; children: React.ReactNode }> = ({ title, aside, children }) => (
  <section className="bg-white rounded-2xl p-5 shadow-sm flex flex-col gap-4">
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-base font-bold text-text">{title}</h2>
      {aside}
    </div>
    {children}
  </section>
);

/** Beside "Hoje": about how many cards a day keep the decks up to date, and a check once today got there. */
const IdealTag: React.FC<{ ideal: number; done: number }> = ({ ideal, done }) => {
  const reached = done >= ideal;
  return (
    <span
      data-testid="ideal-tag"
      aria-label={reached ? t('deck.report.allSetLabel') : t('deck.report.idealLabel', { count: ideal })}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
        reached ? 'bg-success/12 text-success' : 'bg-warm text-soft'
      }`}
    >
      {reached && <Check className="w-3.5 h-3.5" strokeWidth={3} aria-hidden="true" />}
      {reached ? t('deck.report.allSet') : t('deck.report.ideal', { count: ideal })}
    </span>
  );
};

/** The report in the deck look: today's pile, the streak and how full each deck is. */
const DeckReport: React.FC = () => {
  const tasks = useStore((state) => state.tasks);
  const currentStreak = useStore((state) => state.currentStreak);
  const bestStreak = useStore((state) => state.bestStreak);
  const stats = useCatalogStats(tasks, { currentStreak, bestStreak });
  const { toggleTask } = useTaskActions();
  const [showAll, setShowAll] = useState(false);

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 px-6">
        <p className="text-soft text-lg mb-2">{t('report.noData')}</p>
        <p className="text-soft text-sm">{t('report.addTasks')}</p>
      </div>
    );
  }

  const gap = bestStreak - currentStreak;
  const streakPct = bestStreak > 0 ? Math.min(100, (currentStreak / bestStreak) * 100) : 0;
  const doneToday: Task[] = tasks
    .filter((task) => task.isCompleted && task.lastCompletedAt !== undefined && isToday(task.lastCompletedAt))
    .sort((a, b) => (b.lastCompletedAt ?? 0) - (a.lastCompletedAt ?? 0));
  const shown = showAll ? doneToday : doneToday.slice(0, TODAY_MAX_CARDS);
  const levelsToday = DECK_LEVELS.filter((level) => stats.effortDist[level] > 0);
  const ideal = dailyIdeal(tasks);

  return (
    <div className="flex flex-col gap-4 pb-4">
      <Panel
        title={t('deck.report.today')}
        aside={ideal !== undefined && <IdealTag ideal={ideal} done={doneToday.length} />}
      >
        {doneToday.length === 0 ? (
          <p className="text-sm text-soft">{t('deck.report.noneToday')}</p>
        ) : (
          <>
            <p className="text-text -mt-2">
              <b className="text-4xl tabular-nums tracking-tight">{doneToday.length}</b>{' '}
              <span className="text-soft">{t('deck.report.cardsDone', { count: doneToday.length })}</span>
            </p>

            {/* The cards themselves: the level colour and the recurrence say what the old tabs did. */}
            <ul className="flex flex-col gap-1.5">
              {shown.map((task, i) => {
                const [recKey, recOptions] = recurrenceText(task);
                return (
                  <li
                    key={task.id}
                    data-testid="today-card"
                    className="relative flex items-center gap-3 bg-warm rounded-xl pl-4 pr-2.5 py-2.5 overflow-hidden shadow-sm"
                    style={{ transform: `rotate(${i % 2 ? 0.6 : -0.6}deg)` }}
                  >
                    <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: DECK_COLORS[task.level] }} aria-hidden="true" />
                    <span className="flex-1 min-w-0">
                      <span className="block font-semibold text-text leading-snug">{task.title}</span>
                      <span className="block text-xs text-soft mt-0.5">
                        {t(`deck.chip.${DECK_KEYS[task.level]}`)} · {t(recKey, recOptions)}
                      </span>
                    </span>
                    {/* Done by mistake: one tap puts the card back in its deck. */}
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      aria-pressed="true"
                      aria-label={t('deck.catalog.undo', { title: task.title })}
                      className="shrink-0 w-9 h-9 rounded-full bg-success text-white flex items-center justify-center hover:bg-success-dark transition-colors cursor-pointer"
                    >
                      <Check className="w-4 h-4" strokeWidth={3} aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
            {doneToday.length > TODAY_MAX_CARDS && (
              <button
                type="button"
                onClick={() => setShowAll(!showAll)}
                className="self-center -mt-1 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-text cursor-pointer"
              >
                {showAll ? t('deck.catalog.showLess') : t('deck.catalog.showMore', { count: doneToday.length - TODAY_MAX_CARDS })}
              </button>
            )}

            <div className="flex flex-col gap-2">
              <div className="flex h-2.5 rounded-full overflow-hidden gap-0.5" aria-hidden="true">
                {levelsToday.map((level) => (
                  <span key={level} style={{ flexGrow: stats.effortDist[level], background: DECK_COLORS[level] }} />
                ))}
              </div>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-soft">
                {levelsToday.map((level) => (
                  <li key={level} className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ background: DECK_COLORS[level] }} aria-hidden="true" />
                    {t(`deck.level.${DECK_KEYS[level]}`)} <b className="text-text tabular-nums">{stats.effortDist[level]}</b>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </Panel>

      <Panel title={t('deck.report.streak')}>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-warm rounded-xl px-4 py-3">
            <p className="text-xs text-soft">{t('deck.report.current')}</p>
            <p className="text-text"><b className="text-2xl tabular-nums">{currentStreak}</b> {t('deck.report.days', { count: currentStreak })}</p>
          </div>
          <div className="bg-warm rounded-xl px-4 py-3">
            <p className="text-xs text-soft">{t('deck.report.best')}</p>
            <p className="text-text"><b className="text-2xl tabular-nums">{bestStreak}</b> {t('deck.report.days', { count: bestStreak })}</p>
          </div>
        </div>
        <div
          className="h-2.5 rounded-full bg-surface overflow-hidden"
          role="img"
          aria-label={t('report.streakCount', { count: currentStreak })}
        >
          <div className="h-full bg-accent rounded-full" style={{ width: `${streakPct}%` }} />
        </div>
        <p className="text-sm text-soft -mt-1">
          {gap > 0 ? t('deck.report.gap', { count: gap }) : t('deck.report.atBest')}
        </p>
      </Panel>

      <Panel title={t('deck.report.decks')}>
        {DECK_LEVELS.map((level) => {
          const done = stats.totalDone[level];
          const left = stats.totalLeft[level];
          const total = done + left;
          const color = { '--c': DECK_COLORS[level] } as React.CSSProperties;
          return (
            <div key={level} className="grid grid-cols-[3.5rem_1fr] gap-3 items-center">
              <span className="deck-back block w-14 aspect-[11/5] rounded-md relative" style={color}>
                <span className="deck-back-name">{t(`deck.level.${DECK_KEYS[level]}`)}</span>
              </span>
              <div>
                <div
                  className="h-2.5 rounded-full bg-surface overflow-hidden"
                  role="img"
                  aria-label={t('deck.report.progress', { done, total })}
                >
                  <div className="h-full rounded-full" style={{ ...color, background: 'var(--c)', width: `${total ? (done / total) * 100 : 0}%` }} />
                </div>
                <p className="text-xs text-soft mt-1">{t('deck.report.deckSummary', { left, done, count: done })}</p>
              </div>
            </div>
          );
        })}
      </Panel>
    </div>
  );
};

export default DeckReport;
