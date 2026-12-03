import { describe, it, expect } from 'vitest';
import { addDays, subDays } from 'date-fns';
import { EffortLevel, Task } from '../../../types';
import { getCardState, matchesFilter, normalizeText, recurrenceText } from './deckCatalogUtils';

const now = new Date(2026, 11, 3, 12);
const base: Task = { id: 't', title: 'Regar', level: EffortLevel.LOW, recurrenceUnit: 'days', recurrenceInterval: 2 };

describe('getCardState', () => {
  it('puts available tasks in the deck', () => {
    expect(getCardState(base, now)).toEqual({ kind: 'deck' });
  });

  it('marks tasks completed today', () => {
    const task = { ...base, isCompleted: true, lastCompletedAt: now.getTime(), nextAvailableAt: addDays(now, 2).getTime() };
    expect(getCardState(task, now)).toEqual({ kind: 'today' });
  });

  it('says in how many days a recurring card comes back', () => {
    const task = { ...base, isCompleted: true, lastCompletedAt: subDays(now, 1).getTime(), nextAvailableAt: addDays(now, 3).getTime() };
    expect(getCardState(task, now)).toEqual({ kind: 'waiting', days: 3 });
  });

  it('takes one-time tasks done before today out of play', () => {
    const task: Task = { ...base, recurrenceUnit: 'none', isCompleted: true, lastCompletedAt: subDays(now, 2).getTime() };
    expect(getCardState(task, now)).toEqual({ kind: 'out' });
  });
});

describe('matchesFilter', () => {
  const done = { ...base, isCompleted: true, lastCompletedAt: Date.now() };
  const doneBefore = { ...base, isCompleted: true, lastCompletedAt: subDays(new Date(), 3).getTime() };

  it('follows the classic status filter', () => {
    expect(matchesFilter(base, 'all')).toBe(true);
    expect(matchesFilter(base, 'deck')).toBe(true);
    expect(matchesFilter(done, 'deck')).toBe(false);
    expect(matchesFilter(done, 'done')).toBe(true);
    expect(matchesFilter(done, 'today')).toBe(true);
    expect(matchesFilter(doneBefore, 'today')).toBe(false);
  });
});

describe('recurrenceText', () => {
  it('names presets and intervals', () => {
    expect(recurrenceText({ recurrenceUnit: 'none' })).toEqual(['deck.composer.once']);
    expect(recurrenceText({})).toEqual(['deck.composer.once']);
    expect(recurrenceText({ recurrenceUnit: 'weeks', recurrenceInterval: 1 })).toEqual(['deck.composer.weekly']);
    expect(recurrenceText({ recurrenceUnit: 'years' })).toEqual(['deck.composer.yearly']);
    expect(recurrenceText({ recurrenceUnit: 'months', recurrenceInterval: 3 })).toEqual(['recurrence.every.months', { count: 3 }]);
  });
});

describe('normalizeText', () => {
  it('ignores accents and case', () => {
    expect(normalizeText('Média')).toBe('media');
  });
});
