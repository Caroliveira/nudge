import React, { useLayoutEffect, useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import { t } from '@/text';
import { isSameDay } from 'date-fns';
import { useStore } from '../../store/useStore';
import { useTaskActions } from '../../hooks/useTaskActions';
import { useTaskSession } from '../../hooks/useTaskSession';
import { useTaskAvailability } from '../../hooks/useTaskAvailability';
import { EffortLevel } from '../../types';
import {
  DECK_COLORS, DECK_KEYS, LAYER_OFFSET_PX, PILE, cancelAnimations, nextFrame, pileOffset, play,
} from './deckConfig';

interface DeckTaskProps {
  level: EffortLevel;
  /** Where the deck's top card was. When set, the deck travels from there and the card turns over. */
  from: DOMRect | null;
  pileRef: React.RefObject<HTMLDivElement | null>;
  onOpened: () => void;
  /** The card reached the pile and the task is saved as done. */
  onDone: (result: { levelCleared: boolean }) => void;
  onClose: () => void;
}

/** Titles longer than this are set smaller on the card. */
const LONG_TITLE = 34;

/** The chosen deck in the centre, with the current task as its top card turned face up. */
const DeckTask: React.FC<DeckTaskProps> = ({ level, from, pileRef, onOpened, onDone, onClose }) => {
  const currentTask = useStore((state) => state.currentTask);
  const tasks = useStore((state) => state.tasks);
  const { markTaskDone } = useTaskActions();
  const { refreshTask, total, allSeen } = useTaskSession();
  const { availableCounts } = useTaskAvailability();

  const slotRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const behindRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const started = useRef(false);

  const available = availableCounts[level];
  const behindCount = Math.max(0, Math.min(2, available - 1));
  const hasAlternatives = available > 1;
  const color = { '--c': DECK_COLORS[level] } as React.CSSProperties;
  const levelKey = DECK_KEYS[level];

  const setCardFace = (face: 'front' | 'back') => {
    if (cardRef.current) cardRef.current.style.transform = face === 'back' ? 'rotateY(180deg)' : 'none';
  };

  // The top card lifts a little and turns over in place.
  const reveal = async () => {
    const card = cardRef.current;
    cancelAnimations(card);
    await play(card, [
      { transform: 'translateY(0) rotateY(180deg)' },
      { transform: 'translateY(-12px) rotateY(180deg)', offset: 0.25 },
      { transform: 'translateY(-4px) rotateY(0deg)', offset: 0.8 },
      { transform: 'translateY(0) rotateY(0deg)' },
    ], { duration: 820, easing: 'ease-in-out' });
    setCardFace('front');
    cancelAnimations(card);
  };

  useLayoutEffect(() => {
    if (started.current) return;
    started.current = true;
    const slot = slotRef.current;
    const controls = controlsRef.current;
    if (!from || !slot) {
      onOpened();
      return;
    }
    setCardFace('back');
    if (controls) controls.style.opacity = '0';
    const to = slot.getBoundingClientRect();
    const run = async () => {
      if (to.width > 0) {
        const scale = from.width / to.width;
        const dx = from.left + from.width / 2 - (to.left + to.width / 2);
        const dy = from.top + from.height / 2 - (to.top + to.height / 2);
        // The whole deck travels to the centre; every card has the same shape, so nothing stretches.
        await play(slot, [
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
          { transform: 'none' },
        ], { duration: 520, easing: 'cubic-bezier(.3,.8,.3,1)' });
      }
      onOpened();
      await reveal();
      if (controls) {
        controls.style.opacity = '';
        play(controls, [{ opacity: 0 }, { opacity: 1 }], { duration: 250, fill: 'none' });
      }
    };
    run();
    // Runs once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOther = async () => {
    if (busy.current) return;
    busy.current = true;
    const card = cardRef.current;
    const restart = allSeen;
    // Turns back over and slides back into the deck; the next card lifts and turns.
    await play(card, [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(180deg)' }], { duration: 380, easing: 'ease-in-out' });
    await play(card, [
      { transform: 'rotateY(180deg)', opacity: 1 },
      { transform: 'translateX(70px) rotateY(180deg)', opacity: 0 },
    ], { duration: 300, easing: 'ease-in' });
    refreshTask();
    cancelAnimations(card);
    setCardFace('back');
    await nextFrame();
    if (restart) {
      // Every card was seen: the deck is shuffled before the new round.
      await play(slotRef.current, [
        { transform: 'none' },
        { transform: 'translateX(-10px) rotate(-2deg)', offset: 0.2 },
        { transform: 'translateX(10px) rotate(2deg)', offset: 0.45 },
        { transform: 'translateX(-6px) rotate(-1deg)', offset: 0.7 },
        { transform: 'none' },
      ], { duration: 560, easing: 'ease-in-out', fill: 'none' });
    }
    await reveal();
    busy.current = false;
  };

  const handleDone = async () => {
    if (busy.current) return;
    busy.current = true;
    const card = cardRef.current;
    const pile = pileRef.current;
    if (card && pile) {
      const start = card.getBoundingClientRect();
      const target = pile.getBoundingClientRect();
      const now = new Date();
      const count = tasks.filter((task) => task.lastCompletedAt !== undefined && isSameDay(task.lastCompletedAt, now)).length + 1;
      const x = target.left + target.width / 2 + pileOffset(count - 1, count);
      const y = target.bottom - PILE.cardHeight / 2;
      if (start.width > 0) {
        play(behindRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 250 });
        play(controlsRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
        await play(card, [
          { transform: 'translate(0, 0) scale(1)' },
          { transform: 'translate(0, -10px) scale(1.02)', offset: 0.2 },
          { transform: `translate(${x - (start.left + start.width / 2)}px, ${y - (start.top + start.height / 2)}px) scale(${PILE.cardWidth / start.width})` },
        ], { duration: 720, easing: 'cubic-bezier(.45,0,.2,1)' });
      }
    }
    onDone(markTaskDone());
  };

  if (!currentTask) return null;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <div
        ref={slotRef}
        className="deck-slot relative w-full aspect-[11/5]"
        style={{ marginBottom: behindCount * LAYER_OFFSET_PX }}
      >
        <div ref={behindRef} aria-hidden="true">
          {Array.from({ length: behindCount }, (_, i) => behindCount - i).map((depth) => (
            <div
              key={depth}
              className="deck-back absolute inset-x-0 aspect-[11/5] rounded-2xl"
              style={{ ...color, top: depth * LAYER_OFFSET_PX }}
            />
          ))}
        </div>
        <div ref={cardRef} className="deck-card absolute inset-0" style={color}>
          <div className="deck-face absolute inset-0 rounded-2xl bg-white overflow-hidden flex flex-col gap-2 px-5 pt-4 pb-4 short:gap-1 short:px-4 short:pt-3 short:pb-3 shadow-md">
            <div className="deck-front-tint absolute inset-x-0 top-0 h-1/2" aria-hidden="true" />
            <span className="relative inline-flex items-center gap-2 text-sm font-medium text-soft">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: DECK_COLORS[level] }} aria-hidden="true" />
              {t(`deck.chip.${levelKey}`)}
            </span>
            {/* The card keeps its shape, so a long title (or any title on a short phone, where the card is narrower) gets smaller instead of running off the card. */}
            <h2
              className={`relative mt-auto font-semibold text-text text-balance leading-snug ${
                currentTask.title.length > LONG_TITLE
                  ? 'text-base sm:text-lg short:text-sm short:leading-tight line-clamp-3'
                  : 'text-xl sm:text-2xl short:text-base line-clamp-2'
              }`}
            >
              {currentTask.title}
            </h2>
          </div>
          <div className="deck-face deck-face-back deck-back absolute inset-0 rounded-2xl" aria-hidden="true">
            <span className="deck-back-name">{t(`deck.level.${levelKey}`)}</span>
          </div>
        </div>
      </div>

      <div ref={controlsRef} className="w-full flex flex-col items-center gap-6 mt-8 short:mt-5">
        <div className="flex flex-col items-center gap-4 w-full">
          <button
            type="button"
            onClick={handleDone}
            className="w-full py-4 px-8 bg-success text-warm rounded-full text-lg font-medium hover:bg-success-dark transition-colors shadow-sm active:scale-95 cursor-pointer"
          >
            {t('deck.done')}
          </button>
          {/* Kept in place with a single card, so the card does not jump when it is missing. */}
          <button
            type="button"
            onClick={handleOther}
            disabled={!hasAlternatives}
            aria-hidden={!hasAlternatives}
            tabIndex={hasAlternatives ? undefined : -1}
            style={hasAlternatives ? undefined : { visibility: 'hidden' }}
            className="w-full py-4 px-8 bg-transparent border-2 border-surface text-soft rounded-full text-lg font-medium hover:bg-surface hover:text-text transition-all active:scale-95 cursor-pointer"
          >
            {allSeen ? (
              <span className="inline-flex items-center justify-center gap-2">
                <RotateCcw className="w-5 h-5" aria-hidden="true" />
                {t('deck.restart')}
              </span>
            ) : t('deck.other')}
          </button>
          <p className="sr-only" aria-live="polite">{allSeen ? t('deck.allSeen', { total }) : ''}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-soft hover:text-accent transition-colors text-sm underline underline-offset-4 cursor-pointer"
        >
          {t('deck.back')}
        </button>
      </div>
    </div>
  );
};

export default DeckTask;
