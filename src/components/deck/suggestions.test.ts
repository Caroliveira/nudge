import { describe, it, expect } from 'vitest';
import { addDays, subDays } from 'date-fns';
import { EffortLevel, Task } from '../../types';
import { skippedToday, suggestionQueue } from './suggestions';

const now = new Date(2026, 11, 3, 12);
const card = (id: string, unit: Task['recurrenceUnit'], interval: number, daysAgo?: number): Task => ({
  id, title: id, level: EffortLevel.MEDIUM, recurrenceUnit: unit, recurrenceInterval: interval,
  lastCompletedAt: daysAgo === undefined ? undefined : subDays(now, daysAgo).getTime(),
});

describe('suggestionQueue', () => {
  it('puts the cards left more than twice their interval first, the most overdue (for their interval) first', () => {
    const queue = suggestionQueue([
      card('fogao', 'weeks', 1, 10), // 1.4×: back in the deck, not overdue yet
      card('roupa', 'weeks', 1, 20), // 2.9× a week
      card('faxina', 'weeks', 2, 35), // 2.5× two weeks
      card('adubo', 'months', 1, 70), // 2.3× a month
    ], [], now);
    expect(queue.map((task) => task.id)).toEqual(['roupa', 'faxina', 'adubo', 'fogao']);
  });

  it('with nothing overdue, still suggests what is in the decks: one-time and never done cards last', () => {
    const queue = suggestionQueue([
      card('umavez', 'none', 1),
      card('nunca', 'weeks', 1),
      card('fogao', 'weeks', 1, 8),
      card('banho', 'weeks', 2, 20),
      { ...card('feita', 'weeks', 1, 2), isCompleted: true, nextAvailableAt: addDays(now, 5).getTime() },
    ], [], now);
    expect(queue.map((task) => task.id)).toEqual(['banho', 'fogao', 'nunca', 'umavez']);
  });

  it('takes daily cards not done yet today, after the overdue ones', () => {
    expect(suggestionQueue([
      card('ontem', 'days', 1, 1),
      card('nova', 'days', 1),
      card('roupa', 'weeks', 1, 20),
      { ...card('hoje', 'days', 1, 0), isCompleted: true, nextAvailableAt: addDays(now, 1).getTime() }, // done today
    ], [], now).map((task) => task.id)).toEqual(['roupa', 'nova', 'ontem']);
  });

  it('leaves out the cards skipped today and the ones waiting to come back', () => {
    expect(suggestionQueue([
      card('pulada', 'weeks', 1, 30),
      { ...card('fora', 'none', 1, 3), isCompleted: true },
    ], ['pulada'], now)).toEqual([]);
  });

  it('includes cards every 2 days or more', () => {
    expect(suggestionQueue([card('dois', 'days', 2, 5)], [], now).map((task) => task.id)).toEqual(['dois']);
  });
});

describe('skippedToday', () => {
  it('only counts the skips of today', () => {
    expect(skippedToday({ day: new Date(2026, 11, 3).getTime(), ids: ['a'] }, now)).toEqual(['a']);
    expect(skippedToday({ day: new Date(2026, 11, 2).getTime(), ids: ['a'] }, now)).toEqual([]);
    expect(skippedToday(undefined, now)).toEqual([]);
  });
});
