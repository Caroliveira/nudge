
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

/** What the home screen shows: the energy decks and "Sugeridas do dia", or only one of them. */
export type HomeView = 'both' | 'energy' | 'suggested';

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
  /** Cards taken out of "Sugeridas do dia" with ↻, for the day they were taken out (start of that day). */
  suggestionSkips?: { day: number; ids: string[] };
  homeView: HomeView;

  // Actions
  setTasks: (tasks: Task[]) => void;
  setCurrentTask: (task: Task | null) => void;
  setSelectedLevel: (level: EffortLevel | null) => void;
  setBestStreak: (bestStreak: number) => void;
  recordTaskCompletion: (completedAt?: number) => void;
  /** After a card is undone: if no card is left done that day, the day stops counting in the streak. */
  undoTaskCompletion: (now?: number) => void;

  addTask: (task: Task) => void;
  /** Several new cards at once, in the order given, ahead of the others. */
  addTasks: (tasks: Task[]) => void;
  updateTask: (id: string, updates: Partial<Omit<Task, 'id'>>) => void;
  deleteTask: (id: string) => void;
  refreshRecurringTasks: () => void;
  /** Takes a card out of today's suggestions (it stays in its deck); tomorrow it can be suggested again. */
  skipSuggestion: (id: string, now?: number) => void;
  setHomeView: (homeView: HomeView) => void;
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
