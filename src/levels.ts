/** The three energy levels, in the order the app shows them, and their card colours. */
export const LEVELS = ['low', 'medium', 'high'] as const;

export type Level = (typeof LEVELS)[number];

export const LEVEL_COLORS: Record<Level, string> = {
  low: 'var(--nudge-card-low)',
  medium: 'var(--nudge-card-medium)',
  high: 'var(--nudge-card-high)',
};
