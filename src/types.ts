
export enum EffortLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export type RecurrenceUnit = 'days' | 'weeks' | 'months' | 'years' | 'none';
export type RecurringUnit = Exclude<RecurrenceUnit, 'none'>;

export interface Task {
  id: string;
  title: string;
  level: EffortLevel;
  isCompleted?: boolean;
  recurrenceInterval?: number;
  recurrenceUnit?: RecurrenceUnit;
  lastCompletedAt?: number;
  nextAvailableAt?: number;
  /** How the card was before its last "done", so undoing that one brings the earlier time back instead of erasing it. */
  beforeDone?: Pick<Task, 'isCompleted' | 'lastCompletedAt' | 'nextAvailableAt'>;
}

export interface StreakSnapshot {
  currentStreak: number;
  bestStreak: number;
  streakLastUpdatedAt?: number;
}

export interface StoreState {
  // State
  tasks: Task[];
  currentTask: Task | null;
  selectedLevel: EffortLevel | null;
  currentStreak: number;
  bestStreak: number;
  streakLastUpdatedAt?: number;
  /** The streak as it was before the first card of the day, so undoing that day can put it back. */
  streakBeforeToday?: StreakSnapshot;

  // Actions
  setTasks: (tasks: Task[]) => void;
  setCurrentTask: (task: Task | null) => void;
  setSelectedLevel: (level: EffortLevel | null) => void;
  setBestStreak: (bestStreak: number) => void;
  recordTaskCompletion: (completedAt?: number) => void;
  /** After a card is undone: if no card is left done that day, the day stops counting in the streak. */
  undoTaskCompletion: (now?: number) => void;

  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Omit<Task, 'id'>>) => void;
  deleteTask: (id: string) => void;
  refreshRecurringTasks: () => void;
  /** Every card and the streak, gone. */
  resetAll: () => void;
}

export interface CsvTaskRow {
  title: string;
  effort: string;
  interval: string;
  unit: string;
  iscompleted?: string;
  lastcompletedat?: string;
  nextavailableat?: string;
}
