import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/useStore';
import { useTaskAvailability } from '../../hooks/useTaskAvailability';
import { getTasksForLevel, pickRandomTask } from '../../utils/taskUtils';
import { APP_ROUTES } from '../../constants';
import { EffortLevel } from '../../types';
import DeckStack from './DeckStack';
import DeckTask from './DeckTask';
import DayPile from './DayPile';
import { DECK_LEVELS, play } from './deckConfig';

type Phase = 'home' | 'opening' | 'task';

const PEEK_DELAY_STEP_S = 1.4;

/** Home in the "Deck" look: one deck per energy level; picking a deck draws its top card in the same scene. */
const DeckHome: React.FC = () => {
  const { t } = useTranslation();
  const tasks = useStore((state) => state.tasks);
  const selectedLevel = useStore((state) => state.selectedLevel);
  const currentTask = useStore((state) => state.currentTask);
  const setSelectedLevel = useStore((state) => state.setSelectedLevel);
  const setCurrentTask = useStore((state) => state.setCurrentTask);
  const { availableCounts, totalIncomplete, nextRefreshDays } = useTaskAvailability();

  // A task left open (e.g. after a reload) comes back face up, without the opening animation.
  const [phase, setPhase] = useState<Phase>(() => (currentTask && selectedLevel ? 'task' : 'home'));
  const [opening, setOpening] = useState<{ from: DOMRect; key: number } | null>(null);
  const [homeKey, setHomeKey] = useState(0);
  const decksRef = useRef<HTMLDivElement>(null);
  const pileRef = useRef<HTMLDivElement>(null);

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

    setSelectedLevel(level);
    setCurrentTask(picked);
    setOpening({ from, key: Date.now() });
    setPhase('opening');
  };

  const close = () => {
    setSelectedLevel(null);
    setCurrentTask(null);
    setOpening(null);
    setHomeKey((key) => key + 1); // fresh decks, without leftover animation styles
    setPhase('home');
  };

  const allDone = totalIncomplete === 0;

  return (
    <section className="w-full flex flex-col items-center gap-6 short:gap-4 pt-10 short:pt-12 fade-in">
      <h1 className="text-4xl md:text-5xl short:text-3xl text-text font-light text-center text-balance">
        {allDone && phase === 'home' ? t('deck.allDone') : t('home.whatCanYouHandle')}
      </h1>

      {/* Same column as the classic effort buttons; the decks keep their place while a card is open. */}
      <div className="relative w-full max-w-xs short:max-w-[16rem] px-4">
        <div
          key={homeKey}
          ref={decksRef}
          className={`flex flex-col gap-4 short:gap-2 ${phase === 'task' ? 'invisible' : ''}`}
          aria-hidden={phase === 'task'}
        >
          {DECK_LEVELS.map((level, i) => (
            <DeckStack
              key={level}
              level={level}
              availableCount={availableCounts[level]}
              peekDelay={i * PEEK_DELAY_STEP_S}
              onSelect={handleSelect}
            />
          ))}
        </div>

        {phase !== 'home' && selectedLevel && (
          <div className="absolute inset-y-0 inset-x-4">
            <DeckTask
              key={opening?.key ?? 'restored'}
              level={selectedLevel}
              from={opening?.from ?? null}
              pileRef={pileRef}
              onOpened={() => setPhase('task')}
              onClose={close}
            />
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-6 short:gap-3">
        <DayPile ref={pileRef} />

        {allDone && phase === 'home' && nextRefreshDays !== null && (
          <p className="text-sm text-soft text-center">{t('victory.nextTasks', { count: nextRefreshDays })}</p>
        )}

        <nav aria-label={t('aria.catalogNavigation')}>
          <Link
            to={APP_ROUTES.CATALOG}
            className="text-soft hover:text-accent transition-colors flex items-center gap-2 group"
          >
            <span className="w-8 h-px bg-soft group-hover:bg-accent transition-colors" />
            {t('taskCatalog')}
            <span className="w-8 h-px bg-soft group-hover:bg-accent transition-colors" />
          </Link>
        </nav>
      </div>
    </section>
  );
};

export default DeckHome;
