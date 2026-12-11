import React from 'react';
import { Check } from 'lucide-react';
import { t } from '@/text';
import { Level, LEVEL_COLORS } from '../../levels';

const MAX_LAYERS = 3;
const LAYER_OFFSET_PX = 4;
const PEEK_DELAY_STEP_S = 1.4;

interface PreviewDeckProps {
  level: Level;
  count: number;
  /** Place in the column, so the decks don't nudge all at once. */
  index: number;
  onOpen: () => void;
}

/** One level as a deck of face-down cards; a pale card with a ✓ once its cards are done. */
const PreviewDeck: React.FC<PreviewDeckProps> = ({ level, count, index, onOpen }) => {
  const label = t(`preview.level.${level}`);
  const color = { '--c': LEVEL_COLORS[level] } as React.CSSProperties;
  // Same footprint whatever the number of cards, so the column never shifts.
  const footprint = { marginBottom: (MAX_LAYERS - 1) * LAYER_OFFSET_PX };

  if (count === 0) {
    return (
      <div className="deck-ghost relative w-full aspect-[11/5] rounded-2xl" style={{ ...color, ...footprint }}>
        <span className="deck-ghost-mark" aria-hidden="true"><Check strokeWidth={3} /></span>
        <span className="deck-ghost-name">{label}</span>
        <span className="deck-ghost-status">{t('preview.returns')}</span>
      </div>
    );
  }

  const layers = Math.min(count, MAX_LAYERS);
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={t('preview.deck', { label, count })}
      className="deck-button relative block w-full aspect-[11/5] rounded-2xl cursor-pointer"
      style={{ ...color, ...footprint }}
    >
      {Array.from({ length: layers }, (_, i) => layers - 1 - i).map((depth) => (
        <span
          key={depth}
          className={`deck-back absolute inset-x-0 aspect-[11/5] rounded-2xl ${depth === 0 ? 'deck-peek' : ''}`}
          style={{ top: depth * LAYER_OFFSET_PX, '--peek-delay': `${index * PEEK_DELAY_STEP_S}s` } as React.CSSProperties}
        >
          {depth === 0 && <span className="deck-back-name" aria-hidden="true">{label}</span>}
        </span>
      ))}
    </button>
  );
};

export default PreviewDeck;
