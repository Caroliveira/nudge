import { differenceInCalendarDays, isSameDay } from 'date-fns';
import { RecurringUnit, StoreState, Task } from '../../types';
import { isOneTimeTask, isTaskAvailable } from '../../utils/taskUtils';
import { DAYS_PER_UNIT } from './catalog/deckCatalogUtils';

/** Cards shown at once in "Sugeridas do dia". */
export const SUGGESTION_LIMIT = 3;

const intervalDays = (task: Task) =>
  Math.max(1, task.recurrenceInterval ?? 1) * DAYS_PER_UNIT[task.recurrenceUnit as RecurringUnit];

/** Whole days since the card was last done. */
export const daysSince = (task: Task, now: Date = new Date()) =>
  task.lastCompletedAt === undefined ? 0 : differenceInCalendarDays(now, task.lastCompletedAt);

/**
 * Every card in its deck, from every deck, in the order worth suggesting today (the ones in `skipped` stay out):
 * 1. daily cards not done yet today, and the other cards left more than twice their interval;
 * 2. the other cards that come back and are back in their deck;
 * 3. one-time cards and cards never done (there is no way to tell how long they have waited).
 * Within the first two, the most overdue first, relative to the interval: a weekly card left 20 days goes
 * before a fortnightly one left 35, and both before a daily card done yesterday.
 */
export function suggestionQueue(tasks: Task[], skipped: string[] = [], now: Date = new Date()): Task[] {
  const ranked = tasks
    .filter((task) => !skipped.includes(task.id) && isTaskAvailable(task, now))
    .map((task) => {
      const daily = !isOneTimeTask(task) && intervalDays(task) <= 1;
      if (isOneTimeTask(task) || (task.lastCompletedAt === undefined && !daily)) return { task, tier: 3, ratio: 0 };
      // A daily card never done counts as due today.
      const ratio = task.lastCompletedAt === undefined ? 1 : daysSince(task, now) / intervalDays(task);
      return { task, tier: daily || ratio >= 2 ? 1 : 2, ratio };
    });
  return ranked
    .sort((a, b) => a.tier - b.tier || b.ratio - a.ratio || a.task.title.localeCompare(b.task.title))
    .map(({ task }) => task);
}

/** The cards taken out of today's suggestions with ↻ (the ones from an earlier day count no more). */
export const skippedToday = (skips: StoreState['suggestionSkips'], now: Date = new Date()) =>
  skips && isSameDay(skips.day, now) ? skips.ids : [];
