import React from 'react';
import { t } from '@/text';
import { Level, LEVEL_COLORS } from '../../levels';

const CARD_WIDTH_PX = 44;
/** Cards sit close together; the pile never gets wider than the decks. */
const STEP_PX = 14;
const TILTS = [-2, 3, -1, 2, -3];

/** The cards done in the preview, laid in a small pile. The last one drops in from the open card. */
const PreviewPile: React.FC<{ done: readonly Level[] }> = ({ done }) => (
  <div className="flex flex-col items-center gap-2">
    <div className="relative w-full h-7" aria-hidden="true">
      {done.map((level, i) => (
        <span
          key={i}
          data-testid="pile-card"
          className="pile-card absolute bottom-0 h-5 rounded-md bg-white shadow-sm"
          style={{
            width: CARD_WIDTH_PX,
            left: `calc(50% - ${CARD_WIDTH_PX / 2}px + ${(i - (done.length - 1) / 2) * STEP_PX}px)`,
            rotate: `${TILTS[i % TILTS.length]}deg`,
          }}
        >
          <span className="absolute top-1 left-1.5 w-1.5 h-1.5 rounded-full" style={{ background: LEVEL_COLORS[level] }} />
        </span>
      ))}
    </div>
    <p className="text-sm text-soft" role="status">{t('preview.doneToday', { count: done.length })}</p>
  </div>
);

export default PreviewPile;
