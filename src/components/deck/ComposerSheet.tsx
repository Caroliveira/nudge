import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { t } from '@/text';
import { useStore } from '../../store/useStore';
import { EffortLevel, Task } from '../../types';
import DeckComposer from './catalog/DeckComposer';
import { nextFrame, play } from './deckConfig';

/** What the sheet is for: a new card (in `level`) or editing `task`. */
export type ComposerTarget = { kind: 'new'; level: EffortLevel; title?: string } | { kind: 'edit'; task: Task };

interface ComposerSheetProps {
  /** Null keeps the sheet closed. */
  target: ComposerTarget | null;
  onClose: () => void;
  /** The card was saved, new or edited (after it landed, when it flies). */
  onSaved: (id: string, level: EffortLevel) => void;
  /** Where a saved card flies to: its deck on the page. Without one, the card is saved in place. */
  flyTo?: (level: EffortLevel, id: string) => Element | null;
}

const FLIGHT_MS = 640;

const inView = (rect: DOMRect) =>
  rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight;

/**
 * The written card leaves the sheet and lands on `to`: a copy of it travels over the page while the sheet
 * goes down. Resolves with the copy once it has landed on `to`; the caller removes it.
 */
async function flyCard(card: HTMLElement, title: string, to: Element): Promise<HTMLElement | null> {
  const from = card.getBoundingClientRect();
  const end = to.getBoundingClientRect();
  if (!inView(from) || !inView(end)) return null;

  const copy = card.cloneNode(true) as HTMLElement;
  // The title field becomes plain text on the flying copy.
  const field = copy.querySelector('textarea');
  if (field) {
    const text = document.createElement('p');
    text.className = field.className;
    text.textContent = title;
    field.replaceWith(text);
  }
  copy.removeAttribute('data-composer-card');
  copy.setAttribute('aria-hidden', 'true');
  Object.assign(copy.style, {
    position: 'fixed', left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`,
    height: `${from.height}px`, margin: '0', zIndex: '60', transformOrigin: 'top left', pointerEvents: 'none',
  });
  document.body.appendChild(copy);
  card.style.visibility = 'hidden';

  const scale = end.width / from.width;
  const dx = end.left - from.left;
  const dy = end.top - from.top;
  await play(copy, [
    { transform: 'none', boxShadow: '0 4px 12px rgba(0,0,0,.08)' },
    { transform: `translate(${dx * 0.35}px, ${dy * 0.35 - 40}px) rotate(-4deg) scale(${(1 + scale) / 2})`, boxShadow: '0 18px 40px rgba(0,0,0,.18)', offset: 0.45 },
    { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, boxShadow: '0 4px 12px rgba(0,0,0,.08)' },
  ], { duration: FLIGHT_MS, easing: 'cubic-bezier(.4,0,.2,1)' });
  return copy;
}

/** "Nova carta" / "Editar carta" as a sheet over the page, so nothing behind it is lost. */
const ComposerSheet: React.FC<ComposerSheetProps> = ({ target, onClose, onSaved, flyTo }) => {
  const addTask = useStore((state) => state.addTask);
  const updateTask = useStore((state) => state.updateTask);
  const deleteTask = useStore((state) => state.deleteTask);
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!target) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [target, onClose]);

  const editing = target?.kind === 'edit' ? target.task : undefined;

  const save = async (data: Omit<Task, 'id'>) => {
    const id = editing ? editing.id : crypto.randomUUID();
    const card = dialogRef.current?.querySelector<HTMLElement>('[data-composer-card]');
    const to = flyTo?.(data.level, id);

    let copy: HTMLElement | null = null;
    if (card && to && !reduceMotion) {
      onClose(); // the sheet goes down while the card flies
      copy = await flyCard(card, data.title, to);
    }

    // Saved as the card lands, so the deck is already full when the copy goes.
    if (editing) updateTask(id, data);
    else addTask({ ...data, id });
    onSaved(id, data.level);

    // The deck takes the card in.
    await nextFrame();
    copy?.remove();
    play(flyTo?.(data.level, id), [
      { transform: 'none' }, { transform: 'scale(1.04)', offset: 0.4 }, { transform: 'none' },
    ], { duration: 320, easing: 'ease-out', fill: 'none' });
  };

  return (
    <AnimatePresence>
      {target && (
        <div key="sheet" className="fixed inset-0 z-50 flex items-end justify-center">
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
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={t(editing ? 'deck.catalog.editCard' : 'deck.catalog.newCard')}
            className="relative w-full max-w-md max-h-[92dvh] overflow-y-auto bg-warm rounded-t-3xl shadow-2xl px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
            initial={reduceMotion ? { opacity: 0 } : { y: '100%' }}
            animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { y: '100%' }}
            transition={{ type: 'tween', duration: 0.32, ease: [0.3, 0.8, 0.2, 1] }}
          >
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-surface" aria-hidden="true" />
            <DeckComposer
              key={editing ? editing.id : `new-${target.kind === 'new' ? target.level : ''}`}
              initialValues={editing}
              initialLevel={target.kind === 'new' ? target.level : undefined}
              initialTitle={target.kind === 'new' ? target.title : undefined}
              autoFocus={!editing}
              onSubmit={save}
              onCancel={onClose}
              onRemove={editing ? () => { deleteTask(editing.id); onClose(); } : undefined}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ComposerSheet;
