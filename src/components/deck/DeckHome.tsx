import React, { useCallback, useRef, useState } from 'react';
import { t } from '@/text';
import { useStore } from '../../store/useStore';
import { useTaskAvailability } from '../../hooks/useTaskAvailability';
import { getTasksForLevel, pickRandomTask } from '../../utils/taskUtils';
import { EffortLevel } from '../../types';
import DeckStack, { DeckEntrance } from './DeckStack';
import DeckTask from './DeckTask';
import DayPile from './DayPile';
import ComposerSheet from './ComposerSheet';
import { DECK_LEVELS, play } from './deckConfig';

type Phase = 'home' | 'opening' | 'task';

const PEEK_DELAY_STEP_S = 1.4;

/**
 * Home: one deck per energy level. Picking a deck draws its top card in the same scene; "Feito" sends
 * the card to the day pile. An empty deck turns pale and, when tapped, opens "Nova carta" for it.
 * When every deck is empty the title says so and when the next card comes back.
 */
const DeckHome: React.FC = () => {
  const tasks = useStore((state) => state.tasks);
  const selectedLevel = useStore((state) => state.selectedLevel);
  const currentTask = useStore((state) => state.currentTask);
  const setSelectedLevel = useStore((state) => state.setSelectedLevel);
  const setCurrentTask = useStore((state) => state.setCurrentTask);
  const { availableCounts, totalIncomplete, nextRefreshDays, nextRefreshByLevel } = useTaskAvailability();

  // A task left open (e.g. after a reload) comes back face up, without the opening animation.
  const [phase, setPhase] = useState<Phase>(() => (currentTask && selectedLevel ? 'task' : 'home'));
  const [opening, setOpening] = useState<{ from: DOMRect; key: number } | null>(null);
  const [homeKey, setHomeKey] = useState(0);
  const [entrance, setEntrance] = useState<{ level: EffortLevel; kind: DeckEntrance } | null>(null);
  const [adding, setAdding] = useState<EffortLevel | null>(null);
  const decksRef = useRef<HTMLDivElement>(null);
  const pileRef = useRef<HTMLDivElement>(null);

  const isFirstTime = tasks.length === 0;
  const allDone = !isFirstTime && totalIncomplete === 0 && phase === 'home';

  const handleSelect = (level: EffortLevel, topCard: HTMLElement, button: HTMLElement) => {
    if (phase !== 'home') return;
    const picked = pickRandomTask(getTasksForLevel(tasks, level));
    if (!picked) return;

    const from = topCard.getBoundingClientRect();
    decksRef.current?.querySelectorAll<HTMLElement>('[data-deck]').forEach((deck) => {
      if (deck !== button) {
        play(deck, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(-24px)' }], { duration: 300 });
      }
    });
    button.style.visibility = 'hidden';

    setEntrance(null);
    setSelectedLevel(level);
    setCurrentTask(picked);
    setOpening({ from, key: Date.now() });
    setPhase('opening');
  };

  const close = useCallback(() => {
    setSelectedLevel(null);
    setCurrentTask(null);
    setOpening(null);
    setHomeKey((key) => key + 1); // fresh decks, without leftover animation styles
    setPhase('home');
  }, [setSelectedLevel, setCurrentTask]);

  // The card is already on the pile; a deck that ran out turns pale with a ✓.
  const handleDone = (result: { levelCleared: boolean }) => {
    setEntrance(result.levelCleared && selectedLevel ? { level: selectedLevel, kind: 'emptied' } : null);
    close();
  };

  // The new card has flown onto its deck (see ComposerSheet).
  const handleAdded = () => setAdding(null);

  const openComposer = (level: EffortLevel) => {
    if (phase === 'home') setAdding(level);
  };

  const decks = () =>
    DECK_LEVELS.map((level, i) => (
      <DeckStack
        key={level}
        level={level}
        availableCount={availableCounts[level]}
        hasCards={tasks.some((task) => task.level === level)}
        returnsInDays={nextRefreshByLevel[level]}
        peekDelay={i * PEEK_DELAY_STEP_S}
        entrance={entrance?.level === level ? entrance.kind : undefined}
        onSelect={handleSelect}
        onAdd={openComposer}
      />
    ));

  let title = t('home.whatCanYouHandle');
  let subtitle: string | null = null;
  if (isFirstTime) {
    title = t('home.firstTask.title');
    subtitle = t('home.firstTask.subtitle');
  } else if (allDone) {
    title = t('home.allDone.title');
    subtitle = nextRefreshDays === null ? t('home.allDone.noReturn') : t('home.allDone.next', { count: nextRefreshDays });
  }

  const sheet = (
    <ComposerSheet
      target={adding ? { kind: 'new', level: adding } : null}
      onClose={() => setAdding(null)}
      onSaved={handleAdded}
      flyTo={(level) => decksRef.current?.querySelector(`[data-deck="${level}"]`) ?? null}
    />
  );

  return (
    <section className="w-full flex flex-col items-center gap-6 short:gap-4 pt-10 short:pt-12 fade-in">
      <div className={`flex flex-col items-center gap-2 text-center transition-opacity duration-300 ${phase !== 'home' ? 'opacity-30' : ''}`}>
        <h1 className="text-[1.7rem] leading-tight md:text-4xl short:text-2xl text-ink font-semibold tracking-tight text-balance">{title}</h1>
        {subtitle && <p className="text-soft text-balance">{subtitle}</p>}
      </div>

      {/* The decks keep their place while a card is open. */}
      <div className="relative w-full max-w-xs short:max-w-[16rem] px-4">
        <div
          key={homeKey}
          ref={decksRef}
          className={`flex flex-col gap-4 short:gap-2 ${phase === 'task' ? 'invisible' : ''}`}
          aria-hidden={phase === 'task'}
          inert={phase !== 'home'}
        >
          {decks()}
        </div>

        {phase !== 'home' && selectedLevel && (
          <div className="absolute inset-y-0 inset-x-4">
            <DeckTask
              key={opening?.key ?? 'restored'}
              level={selectedLevel}
              from={opening?.from ?? null}
              pileRef={pileRef}
              onOpened={() => setPhase('task')}
              onDone={handleDone}
              onClose={close}
            />
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-6 short:gap-3">
        <DayPile ref={pileRef} />
      </div>

      {sheet}
    </section>
  );
};

export default DeckHome;
