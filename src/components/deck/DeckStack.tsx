import React, { useEffect, useRef } from 'react';
import { Check, Plus } from 'lucide-react';
import { t } from '@/text';
import { EffortLevel } from '../../types';
import { DECK_COLORS, DECK_KEYS, DECK_MAX_LAYERS, LAYER_OFFSET_PX, play } from './deckConfig';

/** How a deck shows up when the home is drawn again: it just ran out. */
export type DeckEntrance = 'emptied';

interface DeckStackProps {
  level: EffortLevel;
  availableCount: number;
  /** The deck has cards, all of them done for now. */
  hasCards: boolean;
  /** Days until one of its done cards comes back, when one will. */
  returnsInDays: number | null;
  peekDelay: number;
  entrance?: DeckEntrance;
  onSelect: (level: EffortLevel, topCard: HTMLElement, button: HTMLElement) => void;
  /** Tapping an empty deck: put a card in it. */
  onAdd: (level: EffortLevel) => void;
}

/**
 * One level as a deck of face-down cards. The top card carries the level name and nudges now and then.
 * An empty deck is a pale card of the same colour: ✓ when its cards are done for now, + when it never had any.
 */
const DeckStack: React.FC<DeckStackProps> = ({
  level, availableCount, hasCards, returnsInDays, peekDelay, entrance, onSelect, onAdd,
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const topCardRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);
  const label = t(`deck.level.${DECK_KEYS[level]}`);
  const isEmpty = availableCount === 0;
  const layers = Math.min(availableCount, DECK_MAX_LAYERS);
  const color = { '--c': DECK_COLORS[level] } as React.CSSProperties;
  // Same footprint whatever the number of cards, so the column never shifts.
  const footprint = { marginBottom: (DECK_MAX_LAYERS - 1) * LAYER_OFFSET_PX };

  let status: string = t('deck.empty');
  if (hasCards) status = returnsInDays === null ? t('deck.noReturn') : t('deck.returns', { count: returnsInDays });

  useEffect(() => {
    if (entrance === 'emptied') {
      play(buttonRef.current, [
        { transform: 'scale(.92)', opacity: 0 },
        { transform: 'scale(1.03)', opacity: 1, offset: 0.6 },
        { transform: 'none', opacity: 1 },
      ], { duration: 520, fill: 'none' });
      play(markRef.current, [
        { transform: 'scale(0)' }, { transform: 'scale(1.25)', offset: 0.6 }, { transform: 'none' },
      ], { duration: 420, delay: 200, fill: 'backwards' });
    }
    // Plays once, when the deck appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClick = () => {
    if (isEmpty) onAdd(level);
    else if (topCardRef.current && buttonRef.current) onSelect(level, topCardRef.current, buttonRef.current);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      data-deck={level}
      onClick={handleClick}
      aria-label={
        isEmpty
          ? t('aria.emptyDeck', { label, status })
          : t('aria.deck', { label, count: availableCount })
      }
      className="deck-button block w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent cursor-pointer"
    >
      {isEmpty ? (
        <div className="deck-ghost relative w-full aspect-[11/5] rounded-2xl text-left" style={{ ...color, ...footprint }}>
          <span ref={markRef} className="deck-ghost-mark" aria-hidden="true">
            {hasCards ? <Check strokeWidth={3} /> : <Plus strokeWidth={2.5} />}
          </span>
          <span className="deck-ghost-name">{label}</span>
          <span className="deck-ghost-status">{status}</span>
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
