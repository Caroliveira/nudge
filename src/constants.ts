import { EffortLevel, RecurrenceUnit, RecurringUnit } from './types';

export const APP_ROUTES = {
  HOME: '/',
  TASK: '/task',
  CATALOG: '/catalog',
  SETTINGS: '/settings',
  PICKS: '/picks',
  PRIVACY: '/privacy',
} as const;

/** Public contact shown in the privacy policy. Leave empty to hide the contact section. */
export const CONTACT_EMAIL = 'nudge@linaoliveira.dev';

export const STORAGE_KEY = 'nudge_tasks';

export const IMPORT_CONFIG = {
  MAX_FILE_SIZE_BYTES: 1024 * 1024, // 1MB
  STATUS_MESSAGE_DURATION_MS: 5000,
} as const;

export const SWIPE_CONFIG = {
  THRESHOLD_PX: 150,
  DRAG_CONSTRAINT_PX: 300,
  DRAG_END_TIMEOUT_MS: 50,
  /** Delete/Backspace must be held this long to delete from the keyboard. */
  HOLD_TO_DELETE_MS: 1500,
} as const;

export const EFFORT_LABELS: Record<EffortLevel, string> = {
  [EffortLevel.LOW]: 'effort.low',
  [EffortLevel.MEDIUM]: 'effort.medium',
  [EffortLevel.HIGH]: 'effort.high',
};

export const SWIPE_ACTIONS = {
  DELETE: {
    threshold: -150,
    baseText: 'swipe.delete',
    activeText: 'swipe.releaseDelete',
    baseColor: 'rgb(239, 68, 68)', // red-500
    activeColor: 'rgb(220, 38, 38)', // red-600
    successText: 'swipe.deleted',
    alignment: 'end' as const,
  },
  EDIT: {
    threshold: 150,
    baseText: 'swipe.edit',
    activeText: 'swipe.releaseEdit',
    successText: 'swipe.editing',
    baseColor: 'rgb(59, 130, 246)', // blue-500
    activeColor: 'rgb(37, 99, 235)', // blue-600
    alignment: 'start' as const,
  },
} as const;

export const EFFORT_COLORS = {
  [EffortLevel.LOW]: 'text-green-600 bg-green-100',
  [EffortLevel.MEDIUM]: 'text-amber-600 bg-amber-100',
  [EffortLevel.HIGH]: 'text-red-600 bg-red-100',
};

export const EFFORT_BAR_COLORS = {
  [EffortLevel.LOW]: 'bg-green-500',
  [EffortLevel.MEDIUM]: 'bg-amber-500',
  [EffortLevel.HIGH]: 'bg-red-500',
};

export const RECURRENCE_LABELS: Record<RecurrenceUnit, string> = {
  days: 'recurrence.days',
  weeks: 'recurrence.weeks',
  months: 'recurrence.months',
  years: 'recurrence.years',
  none: 'recurrence.none',
};

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'pt', label: 'Português' },
] as const;

/**
 * Maximum recurrence interval per unit. Also keeps date math valid: huge intervals made
 * date-fns return an Invalid Date, so completing the task silently failed.
 */
export const RECURRENCE_MAX_INTERVAL: Record<RecurringUnit, number> = {
  days: 99,
  weeks: 52,
  months: 20,
  years: 20,
};

export const RECURRENCE_MAX_ANY_UNIT = Math.max(...Object.values(RECURRENCE_MAX_INTERVAL));

export const getRecurrenceMaxInterval = (unit?: RecurrenceUnit): number =>
  unit && unit !== 'none' ? RECURRENCE_MAX_INTERVAL[unit] : RECURRENCE_MAX_ANY_UNIT;
