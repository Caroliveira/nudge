import { differenceInCalendarDays, isSameDay, isToday } from 'date-fns';
import { RecurrenceUnit, Task } from '../../../types';
import { isOneTimeTask, isTaskAvailable } from '../../../utils/taskUtils';

/** Where a card is right now: in its deck, done today, waiting to come back, or out of play for good. */
export type CardState =
  | { kind: 'deck' }
  | { kind: 'today' }
  | { kind: 'waiting'; days: number }
  | { kind: 'out' };

export function getCardState(task: Task, now: Date = new Date()): CardState {
  if (isTaskAvailable(task, now)) return { kind: 'deck' };
  if (task.lastCompletedAt !== undefined && isSameDay(task.lastCompletedAt, now)) return { kind: 'today' };
  if (!isOneTimeTask(task) && task.nextAvailableAt !== undefined) {
    return { kind: 'waiting', days: Math.max(1, differenceInCalendarDays(task.nextAvailableAt, now)) };
  }
  return { kind: 'out' };
}

/** Whole days since the card was last done (at least 1: today is "feita hoje"). */
export const daysSinceDone = (task: Task, now: Date = new Date()) =>
  task.lastCompletedAt === undefined ? undefined : Math.max(1, differenceInCalendarDays(now, task.lastCompletedAt));

export const DAYS_PER_UNIT: Record<Exclude<RecurrenceUnit, 'none'>, number> = { days: 1, weeks: 7, months: 30.4, years: 365 };

/**
 * About how many cards a day keep every deck up to date: each card that comes back adds 1 ÷ its interval in days
 * (a weekly card adds 1/7). One-time cards add nothing. Undefined when no card comes back.
 */
export function dailyIdeal(tasks: Task[]): number | undefined {
  const perDay = tasks.reduce((sum, task) => {
    if (isOneTimeTask(task)) return sum;
    const unit = task.recurrenceUnit as Exclude<RecurrenceUnit, 'none'>;
    return sum + 1 / (Math.max(1, task.recurrenceInterval ?? 1) * DAYS_PER_UNIT[unit]);
  }, 0);
  return perDay > 0 ? Math.max(1, Math.round(perDay)) : undefined;
}

export type CardFilter = 'all' | 'deck' | 'done' | 'today';
export const CARD_FILTERS: CardFilter[] = ['all', 'deck', 'done', 'today'];

/** Same rules as the classic catalog's status filter. */
export function matchesFilter(task: Task, filter: CardFilter): boolean {
  if (filter === 'deck') return !task.isCompleted;
  if (filter === 'done') return !!task.isCompleted;
  if (filter === 'today') return !!(task.isCompleted && task.lastCompletedAt && isToday(task.lastCompletedAt));
  return true;
}

export const normalizeText = (value: string) =>
  value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Recurrence presets offered when writing a card; anything else is "Other". */
export const RECURRENCE_PRESETS: { unit: RecurrenceUnit; key: 'once' | 'daily' | 'weekly' | 'monthly' }[] = [
  { unit: 'none', key: 'once' },
  { unit: 'days', key: 'daily' },
  { unit: 'weeks', key: 'weekly' },
  { unit: 'months', key: 'monthly' },
];

const EVERY_ONE: Record<Exclude<RecurrenceUnit, 'none'>, string> = {
  days: 'deck.composer.daily',
  weeks: 'deck.composer.weekly',
  months: 'deck.composer.monthly',
  years: 'deck.composer.yearly',
};

/** "Uma vez", "Todo dia", "A cada 3 dias"... as a text key and its options. */
export function recurrenceText(task: Pick<Task, 'recurrenceUnit' | 'recurrenceInterval'>): [string, { count?: number }?] {
  const unit = task.recurrenceUnit ?? 'none';
  if (unit === 'none') return ['deck.composer.once'];
  const interval = task.recurrenceInterval ?? 1;
  if (interval === 1) return [EVERY_ONE[unit]];
  return [`recurrence.every.${unit}`, { count: interval }];
}
