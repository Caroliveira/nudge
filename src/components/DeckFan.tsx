import React from 'react';
import { LEVEL_COLORS } from '../levels';

const CARDS = [
  { color: LEVEL_COLORS.low, place: '-rotate-12 -translate-x-9 translate-y-1' },
  { color: LEVEL_COLORS.high, place: 'rotate-12 translate-x-9 translate-y-1' },
  { color: LEVEL_COLORS.medium, place: '' },
];

/** The three decks as a small fan of card backs, like the app icon. Decorative. */
const DeckFan: React.FC = () => (
  <div className="relative w-40 h-28" aria-hidden="true">
    {CARDS.map(({ color, place }) => (
      <div
        key={color}
        className={`deck-back absolute inset-y-0 left-1/2 -ml-10 w-20 rounded-xl ${place}`}
        style={{ '--c': color } as React.CSSProperties}
      />
    ))}
  </div>
);

export default DeckFan;
