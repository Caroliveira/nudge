import { addDays, addWeeks, addMonths, addYears, startOfDay } from 'date-fns';
import { Task, EffortLevel, RecurringUnit } from '../types';



const recurrenceMap: Record<RecurringUnit, (last: Date, interval: number) => Date> = {
  days: (last, interval) => addDays(last, interval),
  weeks: (last, interval) => addWeeks(last, interval),
  months: (last, interval) => addMonths(last, interval),
  years: (last, interval) => addYears(last, interval),
};

export function getNextAvailableDate(task: Task): Date | null {
  if (!task.lastCompletedAt || !task.recurrenceUnit || task.recurrenceUnit === 'none') return null;
  const last = new Date(task.lastCompletedAt);
  const interval = task.recurrenceInterval ?? 1;
  
  const calculator = recurrenceMap[task.recurrenceUnit as RecurringUnit];
  const nextDate = calculator?.(last, interval) ?? last;
  return startOfDay(nextDate);
}

/**
 * Done: the card is marked today and remembers how it was before. Undone: it goes back to how it was before that
 * "done" (an earlier time stays: it happened), or to never done if there is nothing to go back to.
 */
export function calculateTaskCompletion(task: Task, isCompleted: boolean): Task {
  if (!isCompleted) {
    const before = task.beforeDone;
    return {
      ...task,
      isCompleted: before?.isCompleted ?? false,
      lastCompletedAt: before?.lastCompletedAt,
      nextAvailableAt: before?.nextAvailableAt,
      beforeDone: undefined,
    };
  }

  const lastCompletedAt = Date.now();
  const nextDate = getNextAvailableDate({ ...task, lastCompletedAt });
  return {
    ...task,
    isCompleted: true,
    lastCompletedAt,
    nextAvailableAt: nextDate ? nextDate.getTime() : undefined,
    beforeDone: { isCompleted: task.isCompleted, lastCompletedAt: task.lastCompletedAt, nextAvailableAt: task.nextAvailableAt },
  };
}

/** Back in its deck now, keeping the last time it was done. */
export function putTaskBack(task: Task): Task {
  return { ...task, isCompleted: false, nextAvailableAt: undefined, beforeDone: undefined };
}

export function isTaskAvailable(task: Task, now: Date = new Date()): boolean {
  if (!task.isCompleted) return true;
  if (task.nextAvailableAt !== undefined) return now.getTime() >= task.nextAvailableAt;
  return false;
}

export const pickRandomTask = (tasks: Task[]): Task | null => {
  if (tasks.length === 0) return null;
  return tasks[Math.floor(Math.random() * tasks.length)];
};

export const isOneTimeTask = (task: Task): boolean => {
  return !task.recurrenceUnit || task.recurrenceUnit === 'none';
};

export const getTasksForLevel = (tasks: Task[], level: EffortLevel, now: Date = new Date()): Task[] => {
  return tasks.filter(t => t.level === level && isTaskAvailable(t, now));
};
