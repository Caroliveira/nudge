import React, { useEffect, useReducer, useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import { t, tList } from '@/text';
import { LEVELS } from '../../levels';
import PreviewCard from './PreviewCard';
import PreviewDeck from './PreviewDeck';
import PreviewPile from './PreviewPile';
import { Decks, previewReducer, startPreview } from './previewState';

const exampleDecks = () => tList<Decks>('preview.cards');

/**
 * The app's home screen to try on the landing page, with example cards: pick a deck, turn a card over,
 * do it or ask for another. Nothing is saved.
 */
const HomePreview: React.FC = () => {
  const [{ decks, open, done, turn }, dispatch] = useReducer(previewReducer, undefined, () => startPreview(exampleDecks()));
  const areaRef = useRef<HTMLDivElement>(null);
  const previousOpen = useRef(open);
  const allDone = LEVELS.every((level) => decks[level].length === 0);

  // The button just used is gone: keep the keyboard and screen reader in the phone.
  useEffect(() => {
    if (previousOpen.current !== open) areaRef.current?.focus({ preventScroll: true });
    previousOpen.current = open;
  }, [open]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-72 md:w-80 aspect-[1/2] bg-warm rounded-[2rem] border-[6px] border-ink shadow-lg overflow-hidden">
        <section aria-label={t('preview.label')} className="h-full px-8 md:px-9 flex flex-col justify-center gap-5">
          <h2 className={`text-xl font-semibold tracking-tight text-ink text-center transition-opacity ${open ? 'opacity-30' : ''}`}>
            {allDone ? t('preview.allDone') : t('preview.title')}
          </h2>

          <div ref={areaRef} tabIndex={-1} className="relative outline-none">
            {/* The decks keep their place while a card is open. */}
            <div className={`flex flex-col gap-3 ${open ? 'invisible' : ''}`}>
              {LEVELS.map((level, index) => (
                <PreviewDeck
                  key={level}
                  level={level}
                  index={index}
                  count={decks[level].length}
                  onOpen={() => dispatch({ type: 'open', level })}
                />
              ))}
            </div>
            {open && (
              <PreviewCard
                level={open}
                title={decks[open][0]}
                turn={turn}
                hasOthers={decks[open].length > 1}
                onDone={() => dispatch({ type: 'done' })}
                onOther={() => dispatch({ type: 'other' })}
                onClose={() => dispatch({ type: 'close' })}
              />
            )}
          </div>

          <PreviewPile done={done} />
        </section>
      </div>

      {allDone ? (
        <button
          type="button"
          onClick={() => {
            dispatch({ type: 'restart', decks: exampleDecks() });
            areaRef.current?.focus({ preventScroll: true });
          }}
          className="inline-flex items-center gap-2 min-h-11 px-4 text-sm font-medium text-accent underline underline-offset-4 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          {t('preview.restart')}
        </button>
      ) : (
        <p className="min-h-11 flex items-center text-sm text-soft">{t('preview.hint')}</p>
      )}
    </div>
  );
};

export default HomePreview;
