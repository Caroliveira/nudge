import React, { useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { isSameDay } from 'date-fns';
import { useStore } from '../../store/useStore';
import { DECK_COLORS, PILE, pileOffset, pileTilt, play } from './deckConfig';

interface DayPileProps {
  ref?: React.Ref<HTMLDivElement>;
}

/** The cards finished today, laid in a small pile. `ref` points at the pile area, the target of "Done". */
const DayPile: React.FC<DayPileProps> = ({ ref }) => {
  const { t } = useTranslation();
  const tasks = useStore((state) => state.tasks);
  const lastCardRef = useRef<HTMLDivElement>(null);
  const previousCount = useRef<number | null>(null);

  const doneToday = useMemo(() => {
    const now = new Date();
    return tasks
      .filter((task) => task.lastCompletedAt !== undefined && isSameDay(task.lastCompletedAt, now))
      .sort((a, b) => (a.lastCompletedAt ?? 0) - (b.lastCompletedAt ?? 0));
  }, [tasks]);

  const count = doneToday.length;

  useEffect(() => {
    // A small bounce when a card lands on the pile (not on first render).
    if (previousCount.current !== null && count > previousCount.current) {
      const tilt = pileTilt(doneToday[count - 1].id);
      play(lastCardRef.current, [
        { transform: `translateY(-6px) rotate(${tilt}deg)` },
        { transform: `translateY(0) rotate(${tilt}deg)` },
      ], { duration: 300, easing: 'cubic-bezier(.3,1.6,.5,1)', fill: 'none' });
    }
    previousCount.current = count;
  }, [count, doneToday]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div ref={ref} className="relative" style={{ width: PILE.width, height: PILE.cardHeight + 8 }}>
        {doneToday.map((task, i) => (
          <div
            key={task.id}
            ref={i === count - 1 ? lastCardRef : undefined}
            data-testid="pile-card"
            className="absolute bottom-0 rounded-md bg-white shadow-sm"
            style={{
              width: PILE.cardWidth,
              height: PILE.cardHeight,
              left: `calc(50% - ${PILE.cardWidth / 2}px + ${pileOffset(i, count)}px)`,
              transform: `rotate(${pileTilt(task.id)}deg)`,
            }}
          >
            <span
              className="absolute top-1 left-1.5 w-1.5 h-1.5 rounded-full"
              style={{ background: DECK_COLORS[task.level] }}
            />
          </div>
        ))}
      </div>
      <p className="text-sm text-soft">{t('deck.doneToday', { count })}</p>
    </div>
  );
};

export default DayPile;
