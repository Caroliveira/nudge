import React, { useEffect, useRef, useState } from 'react';
import { t } from '@/text';
import { useTaskForm } from '../../../hooks/useTaskForm';
import { getRecurrenceMaxInterval } from '../../../constants';
import { EffortLevel, RecurringUnit, Task } from '../../../types';
import { DECK_COLORS, DECK_KEYS, DECK_LEVELS, play } from '../deckConfig';
import { RECURRENCE_PRESETS } from './deckCatalogUtils';

/** Longest title that still fits on the card on small phones (measured at 256px wide). */
export const TITLE_MAX = 50;
const UNITS: RecurringUnit[] = ['days', 'weeks', 'months', 'years'];

interface DeckComposerProps {
  initialValues?: Task;
  /** Deck picked when writing a new card. */
  initialLevel?: EffortLevel;
  /** A new card's title already written (from a search with no result). */
  initialTitle?: string;
  /** Puts the cursor on the title when the composer opens. */
  autoFocus?: boolean;
  onSubmit: (task: Omit<Task, 'id'>) => void;
  onCancel: () => void;
  /** Only when editing. */
  onRemove?: () => void;
}

/** Writing a card: the title goes straight onto the card, the deck is picked by its back. */
const DeckComposer: React.FC<DeckComposerProps> = ({
  initialValues, initialLevel, initialTitle, autoFocus = false, onSubmit, onCancel, onRemove,
}) => {
  const {
    title, updateTitle, level, updateLevel, recurrenceInterval, updateRecurrenceInterval,
    recurrenceUnit, updateRecurrenceUnit, errors, isSuccess, handleSubmit,
  } = useTaskForm({ onSubmit, initialValues: initialValues ?? { level: initialLevel, title: initialTitle } });
  const cardRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLTextAreaElement>(null);

  // A title already written (from a search): the cursor starts after it, ready to keep typing.
  useEffect(() => {
    const el = titleRef.current;
    if (el && autoFocus && initialTitle) el.setSelectionRange(el.value.length, el.value.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const interval = recurrenceInterval === '' ? 1 : recurrenceInterval;
  const [custom, setCustom] = useState(
    () => recurrenceUnit !== 'none' && !RECURRENCE_PRESETS.some((p) => p.unit === recurrenceUnit && interval === 1),
  );
  const isEditing = !!initialValues;
  const color = { '--c': DECK_COLORS[level] } as React.CSSProperties;

  useEffect(() => {
    if (!errors.title) return;
    play(cardRef.current, [
      { transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' },
    ], { duration: 300, fill: 'none' });
  }, [errors.title]);

  const pickPreset = (unit: (typeof RECURRENCE_PRESETS)[number]['unit']) => {
    setCustom(false);
    updateRecurrenceUnit(unit);
    updateRecurrenceInterval(1);
  };

  const pickCustom = () => {
    setCustom(true);
    if (recurrenceUnit === 'none') updateRecurrenceUnit('days');
    if (interval === 1) updateRecurrenceInterval(2);
  };

  const step = (delta: number) => {
    const max = getRecurrenceMaxInterval(recurrenceUnit);
    updateRecurrenceInterval(Math.max(1, Math.min(max, interval + delta)));
  };

  const chip = (selected: boolean) =>
    `rounded-full px-2 py-1.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${selected ? 'bg-accent text-warm' : 'bg-surface text-soft hover:text-text'}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 pb-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-2xl font-semibold text-text">
          {t(isEditing ? 'deck.catalog.editCard' : 'deck.catalog.newCard')}
        </h2>
        <button type="button" onClick={onCancel} className="text-soft hover:text-accent underline underline-offset-4 text-sm cursor-pointer">
          {t('form.cancel')}
        </button>
      </div>

      <div
        ref={cardRef}
        data-composer-card
        style={color}
        className={`relative w-full max-w-sm self-center aspect-[11/5] rounded-2xl bg-white overflow-hidden flex flex-col gap-2 px-5 pt-4 pb-4 shadow-md ${errors.title ? 'ring-2 ring-red-700' : ''}`}
      >
        <div className="deck-front-tint absolute inset-x-0 top-0 h-1/2 transition-colors" aria-hidden="true" />
        <span className="relative inline-flex items-center gap-2 text-sm font-medium text-soft">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: DECK_COLORS[level] }} aria-hidden="true" />
          {t(`deck.chip.${DECK_KEYS[level]}`)}
        </span>
        <textarea
          value={title}
          onChange={(e) => updateTitle(e.target.value)}
          rows={2}
          maxLength={TITLE_MAX}
          autoFocus={autoFocus}
          ref={titleRef}
          placeholder={t('form.placeholder')}
          aria-label={t('deck.composer.title')}
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? 'composer-title-error' : undefined}
          className="relative mt-auto bg-transparent resize-none outline-none text-xl font-semibold leading-snug text-text placeholder:text-subtle"
        />
        {title.length >= TITLE_MAX - 10 && (
          <span
            className={`absolute top-4 right-5 text-xs tabular-nums ${title.length >= TITLE_MAX ? 'text-text font-semibold' : 'text-soft'}`}
            aria-live="polite"
          >
            <span aria-hidden="true">{title.length}/{TITLE_MAX}</span>
            <span className="sr-only">{t('deck.composer.titleCount', { count: title.length, max: TITLE_MAX })}</span>
          </span>
        )}
      </div>
      {errors.title && (
        <p id="composer-title-error" className="text-sm text-red-700 -mt-2">{t('deck.composer.titleRequired')}</p>
      )}

      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm font-semibold text-soft mb-2">{t('deck.composer.deck')}</legend>
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label={t('deck.composer.deck')}>
          {DECK_LEVELS.map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={level === option}
              onClick={() => updateLevel(option)}
              style={{ '--c': DECK_COLORS[option] } as React.CSSProperties}
              className={`deck-back relative aspect-[11/6] rounded-xl transition-transform cursor-pointer ${level === option ? '-translate-y-1 outline-3 outline-offset-2 outline-accent' : ''}`}
            >
              <span className="deck-back-name" style={{ fontSize: '15cqw' }}>{t(`deck.level.${DECK_KEYS[option]}`)}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm font-semibold text-soft mb-2">{t('deck.composer.returns')}</legend>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2" role="radiogroup" aria-label={t('deck.composer.returns')}>
          {RECURRENCE_PRESETS.map((preset) => {
            const selected = !custom && recurrenceUnit === preset.unit && (preset.unit === 'none' || interval === 1);
            return (
              <button key={preset.key} type="button" role="radio" aria-checked={selected} onClick={() => pickPreset(preset.unit)} className={chip(selected)}>
                {/* Under "Volta pro monte", a one-time card reads "Não volta" ("Uma vez" read as "comes back once"). */}
                {t(preset.key === 'once' ? 'deck.composer.noReturn' : `deck.composer.${preset.key}`)}
              </button>
            );
          })}
          <button type="button" role="radio" aria-checked={custom} onClick={pickCustom} className={chip(custom)}>
            {t('deck.composer.other')}
          </button>
        </div>

        {custom && recurrenceUnit !== 'none' && (
          <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 mt-1">
            <span className="text-text whitespace-nowrap">{t('deck.composer.every')}</span>
            <button type="button" onClick={() => step(-1)} aria-label={t('deck.composer.less')} className="w-9 h-9 rounded-lg bg-surface text-lg cursor-pointer">−</button>
            <output aria-label={t('form.recurrenceInterval')} className="min-w-7 text-center text-lg font-bold tabular-nums">{interval}</output>
            <button type="button" onClick={() => step(1)} aria-label={t('deck.composer.more')} className="w-9 h-9 rounded-lg bg-surface text-lg cursor-pointer">+</button>
            <select
              value={recurrenceUnit}
              aria-label={t('deck.composer.unit')}
              onChange={(e) => {
                const unit = e.target.value as RecurringUnit;
                updateRecurrenceUnit(unit);
                updateRecurrenceInterval(Math.min(interval, getRecurrenceMaxInterval(unit)));
              }}
              className="ml-auto bg-surface rounded-lg px-2 py-1.5 text-text"
            >
              {UNITS.map((unit) => <option key={unit} value={unit}>{t(`form.units.${unit}`)}</option>)}
            </select>
          </div>
        )}
      </fieldset>

      <div className="flex flex-col items-center gap-4 mt-2">
        <button
          type="submit"
          disabled={isSuccess}
          className="w-full py-4 px-8 bg-accent text-warm rounded-full text-lg font-medium shadow-sm active:scale-95 transition-transform disabled:opacity-70 cursor-pointer"
        >
          {t(isEditing ? 'deck.composer.save' : 'deck.composer.add')}
        </button>
        {onRemove && (
          <button type="button" onClick={onRemove} className="text-sm text-red-700 underline underline-offset-4 cursor-pointer">
            {t('deck.composer.remove')}
          </button>
        )}
      </div>
    </form>
  );
};

export default DeckComposer;
