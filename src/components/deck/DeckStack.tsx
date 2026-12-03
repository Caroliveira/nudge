import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { EffortLevel } from '../../types';
import { DECK_COLORS, DECK_KEYS, DECK_MAX_LAYERS, LAYER_OFFSET_PX } from './deckConfig';

interface DeckStackProps {
  level: EffortLevel;
  availableCount: number;
  peekDelay: number;
  onSelect: (level: EffortLevel, topCard: HTMLElement, button: HTMLElement) => void;
}

/** One level as a deck of face-down cards. The top card carries the level name and nudges now and then. */
const DeckStack: React.FC<DeckStackProps> = ({ level, availableCount, peekDelay, onSelect }) => {
  const { t } = useTranslation();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const topCardRef = useRef<HTMLDivElement>(null);
  const label = t(`deck.level.${DECK_KEYS[level]}`);
  const isEmpty = availableCount === 0;
  const layers = Math.min(availableCount, DECK_MAX_LAYERS);
  const color = { '--c': DECK_COLORS[level] } as React.CSSProperties;
  // Same footprint whatever the number of cards, so the column never shifts.
  const footprint = { marginBottom: (DECK_MAX_LAYERS - 1) * LAYER_OFFSET_PX };

  const handleClick = () => {
    if (topCardRef.current && buttonRef.current) onSelect(level, topCardRef.current, buttonRef.current);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      data-deck={level}
      disabled={isEmpty}
      onClick={handleClick}
      aria-label={
        isEmpty
          ? t('aria.noTasks', { label })
          : t('aria.tasksAvailable', { label, count: availableCount })
      }
      className="deck-button block w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed cursor-pointer"
    >
      {isEmpty ? (
        <div
          className="w-full aspect-[11/5] rounded-2xl bg-surface/70 flex items-end px-[6%] pb-[4.5%] text-xl font-semibold text-soft"
          style={footprint}
        >
          {label} · {t('deck.empty')}
        </div>
      ) : (
        <div className="relative w-full aspect-[11/5]" style={footprint}>
          {Array.from({ length: layers }, (_, i) => {
            const isTop = i === layers - 1;
            return (
              <div
                key={i}
                ref={isTop ? topCardRef : undefined}
                className={`deck-back absolute inset-x-0 aspect-[11/5] rounded-2xl ${isTop ? 'deck-peek' : ''}`}
                style={{
                  ...color,
                  top: (layers - 1 - i) * LAYER_OFFSET_PX,
                  ...(isTop ? { '--peek-delay': `${peekDelay}s` } as React.CSSProperties : {}),
                }}
              >
                {isTop && <span className="deck-back-name" aria-hidden="true">{label}</span>}
              </div>
            );
          })}
        </div>
      )}
    </button>
  );
};

export default DeckStack;
