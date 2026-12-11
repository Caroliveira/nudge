import React from 'react';
import { t } from '@/text';
import { Level, LEVELS, LEVEL_COLORS } from '../../levels';

interface PreviewCardProps {
  level: Level;
  title: string;
  /** Changes with every card drawn, which turns the new one over. */
  turn: number;
  hasOthers: boolean;
  onDone: () => void;
  onOther: () => void;
  onClose: () => void;
}

/** The card drawn from a deck, and what can be done with it. */
const PreviewCard: React.FC<PreviewCardProps> = ({ level, title, turn, hasOthers, onDone, onOther, onClose }) => {
  const color = LEVEL_COLORS[level];
  // The card comes from where its deck was: above, at or below the middle of the column.
  const style = { '--c': color, '--from': LEVELS.indexOf(level) - 1 } as React.CSSProperties;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
      <div className="deck-slot w-full aspect-[11/5] mb-1" style={style} aria-live="polite">
        <div key={turn} className="deck-card deck-draw relative w-full h-full">
          <div className="deck-face absolute inset-0 rounded-2xl bg-white shadow-md overflow-hidden flex flex-col px-4 py-3">
            <div className="deck-front-tint absolute inset-x-0 top-0 h-1/2" aria-hidden="true" />
            <p className="relative flex items-center gap-1.5 text-xs font-medium text-soft">
              <span className="w-2 h-2 rounded-full" style={{ background: color }} aria-hidden="true" />
              {t(`preview.energy.${level}`)}
            </p>
            <p className="relative mt-auto text-base leading-snug font-semibold text-text text-balance">{title}</p>
          </div>
          <div className="deck-face deck-face-back deck-back absolute inset-0 rounded-2xl" aria-hidden="true" />
        </div>
      </div>

      <button
        type="button"
        onClick={onDone}
        className="w-full min-h-11 bg-success text-warm rounded-full font-medium shadow-sm hover:bg-success-dark active:scale-95 transition cursor-pointer"
      >
        {t('preview.done')}
      </button>
      {/* Keeps its place with a single card left, so nothing jumps. */}
      <button
        type="button"
        onClick={onOther}
        className={`w-full min-h-11 border-2 border-surface text-soft rounded-full font-medium hover:bg-surface hover:text-text active:scale-95 transition cursor-pointer ${hasOthers ? '' : 'invisible'}`}
      >
        {t('preview.other')}
      </button>
      <button
        type="button"
        onClick={onClose}
        className="min-h-11 px-4 text-sm text-soft underline underline-offset-4 hover:text-accent cursor-pointer"
      >
        {t('preview.back')}
      </button>
    </div>
  );
};

export default PreviewCard;
