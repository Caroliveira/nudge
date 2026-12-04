import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, RefreshCw } from 'lucide-react';
import { t } from '@/text';
import { useStore } from '../../store/useStore';
import { useTaskActions } from '../../hooks/useTaskActions';
import { getCardState, recurrenceText } from './catalog/deckCatalogUtils';
import { DECK_COLORS } from './deckConfig';
import { SUGGESTION_LIMIT, daysSince, skippedToday, suggestionQueue } from './suggestions';

interface SuggestionsSheetProps {
  open: boolean;
  onClose: () => void;
}

/**
 * The list of "Sugeridas do dia", in the sheet or straight on the home screen. It is set when it appears: a card
 * marked here stays (with its check, so it can be undone) until it goes, and ↻ swaps a card for the next in line.
 * `onClose` puts the title and "Fechar" on top (in the sheet); on the home screen the page title says it.
 */
export const SuggestionsList: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const tasks = useStore((state) => state.tasks);
  const skipSuggestion = useStore((state) => state.skipSuggestion);
  const { toggleTask } = useTaskActions();

  const [shown, setShown] = useState<string[]>(() => {
    const { tasks: all, suggestionSkips } = useStore.getState();
    return suggestionQueue(all, skippedToday(suggestionSkips)).slice(0, SUGGESTION_LIMIT).map((task) => task.id);
  });
  const [fresh, setFresh] = useState<string | null>(null);
  const [queueEmpty, setQueueEmpty] = useState(false);

  const swap = (id: string) => {
    skipSuggestion(id);
    const { tasks: all, suggestionSkips } = useStore.getState();
    const next = suggestionQueue(all, skippedToday(suggestionSkips)).find((task) => !shown.includes(task.id));
    // The next card takes the place of the one swapped out.
    setShown((ids) => ids.flatMap((x) => (x === id ? (next ? [next.id] : []) : [x])));
    setFresh(next?.id ?? null);
    setQueueEmpty(!next);
  };

  const cards = shown.flatMap((id) => tasks.find((task) => task.id === id) ?? []);
  const reduceMotion = useReducedMotion();

  return (
    <>
      {onClose && (
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="text-xl font-bold tracking-tight text-text">{t('deck.suggested.title')}</h2>
          <button type="button" onClick={onClose} className="text-sm text-soft underline underline-offset-4 hover:text-text cursor-pointer">
            {t('deck.suggested.close')}
          </button>
        </div>
      )}

      {/* The card swapped out slides away to the right and the next one slides in where it was. */}
      <ul className="relative flex flex-col gap-2">
          <AnimatePresence initial={false} mode="popLayout">
          {cards.map((task) => {
            const done = getCardState(task).kind === 'today';
            const [recKey, recOptions] = recurrenceText(task);
            // A card done here shows when it was last done before today.
            const before = done ? task.beforeDone?.lastCompletedAt : task.lastCompletedAt;
            const since = before === undefined
              ? t('deck.suggested.never')
              : t('deck.suggested.since', { count: daysSince({ ...task, lastCompletedAt: before }) });
            return (
              <motion.li
                key={task.id}
                layout={!reduceMotion}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -28 }}
                animate={{ opacity: 1, x: 0, transition: { duration: 0.28, delay: reduceMotion ? 0 : 0.08, ease: [0.3, 0.8, 0.2, 1] } }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 72, transition: { duration: 0.22, ease: 'easeIn' } }}
                data-testid="suggested-card"
                className={`relative flex items-center gap-2 bg-white rounded-xl pl-4 pr-2.5 py-2.5 overflow-hidden shadow-sm ${
                  fresh === task.id ? 'deck-flash' : ''
                }`}
              >
                <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: DECK_COLORS[task.level] }} aria-hidden="true" />
                <span className="flex-1 min-w-0">
                  <span className={`block font-semibold leading-snug truncate ${done ? 'text-soft' : 'text-text'}`}>{task.title}</span>
                  <span className="block text-xs text-soft mt-0.5 truncate">
                    {t(recKey, recOptions)} · <b className="font-semibold text-accent">{since}</b>
                  </span>
                </span>
                {!done && (
                  <button
                    type="button"
                    onClick={() => swap(task.id)}
                    aria-label={t('deck.suggested.swap', { title: task.title })}
                    className="shrink-0 w-9 h-9 rounded-full bg-warm text-soft hover:text-text flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  aria-pressed={done}
                  aria-label={t(done ? 'deck.catalog.undo' : 'deck.catalog.complete', { title: task.title })}
                  className={`shrink-0 w-9 h-9 rounded-full border-2 flex items-center justify-center transition-colors cursor-pointer ${done
                    ? 'bg-success border-success text-white'
                    : 'bg-white border-surface text-transparent hover:border-success hover:text-success'}`}
                >
                  <Check className="w-4 h-4" strokeWidth={3} aria-hidden="true" />
                </button>
              </motion.li>
            );
          })}
          </AnimatePresence>
      </ul>
      {cards.length === 0
        ? <p className="text-sm text-soft py-4 text-center">{t('deck.suggested.none')}</p>
        : queueEmpty && <p className="text-xs text-soft text-center mt-3">{t('deck.suggested.queueEmpty')}</p>}
    </>
  );
};

/** "Sugeridas do dia" as a sheet over the home screen. */
const SuggestionsSheet: React.FC<SuggestionsSheetProps> = ({ open, onClose }) => {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div key="suggestions" className="fixed inset-0 z-50 flex items-end justify-center">
          <motion.div
            className="absolute inset-0 bg-text/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t('deck.suggested.title')}
            className="relative w-full max-w-md max-h-[92dvh] overflow-y-auto bg-warm rounded-t-3xl shadow-2xl px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
            initial={reduceMotion ? { opacity: 0 } : { y: '100%' }}
            animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { y: '100%' }}
            transition={{ type: 'tween', duration: 0.32, ease: [0.3, 0.8, 0.2, 1] }}
          >
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-surface" aria-hidden="true" />
            <SuggestionsList onClose={onClose} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SuggestionsSheet;
