import { RecurrenceUnit, RecurringUnit } from './types';

export const APP_ROUTES = {
  HOME: '/',
  CATALOG: '/catalog',
  REPORT: '/report',
  SETTINGS: '/settings',
  PICKS: '/picks',
  WAYS: '/ways',
  PRIVACY: '/privacy',
} as const;

/** Public contact shown in the privacy policy. Leave empty to hide the contact section. */
export const CONTACT_EMAIL = 'nudge@linaoliveira.dev';

export const STORAGE_KEY = 'nudge_tasks';

export const IMPORT_CONFIG = {
  MAX_FILE_SIZE_BYTES: 1024 * 1024, // 1MB
  STATUS_MESSAGE_DURATION_MS: 5000,
} as const;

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
