import { EffortLevel } from '../../types';

export const DECK_LEVELS: EffortLevel[] = [EffortLevel.LOW, EffortLevel.MEDIUM, EffortLevel.HIGH];

/** Card colour per level: the effort bar colours of the active palette (see index.css). */
export const DECK_COLORS: Record<EffortLevel, string> = {
  [EffortLevel.LOW]: 'var(--nudge-effort-low-bar)',
  [EffortLevel.MEDIUM]: 'var(--nudge-effort-medium-bar)',
  [EffortLevel.HIGH]: 'var(--nudge-effort-high-bar)',
};

/** i18n key suffix per level (`deck.level.low`, `deck.chip.low`...). */
export const DECK_KEYS: Record<EffortLevel, 'low' | 'medium' | 'high'> = {
  [EffortLevel.LOW]: 'low',
  [EffortLevel.MEDIUM]: 'medium',
  [EffortLevel.HIGH]: 'high',
};

/*
 * Every card (home decks and the drawn card) is as wide as the column and uses `aspect-[11/5]`,
 * so moving a deck to the centre never stretches it.
 */

/** Vertical step between the cards of a deck, in px. */
export const LAYER_OFFSET_PX = 5;

/** Cards drawn in a deck at most; the real count is never shown. */
export const DECK_MAX_LAYERS = 3;

export const PILE = { width: 240, cardWidth: 44, cardHeight: 20, step: 19 } as const;

/** Horizontal offset (px from the pile's centre) of card `index` in a pile of `count` cards. */
export function pileOffset(index: number, count: number): number {
  if (count <= 1) return 0;
  const step = Math.min(PILE.step, (PILE.width - PILE.cardWidth) / (count - 1));
  return (index - (count - 1) / 2) * step;
}

/** Small stable tilt for a pile card, so cards don't jump around between renders. */
export function pileTilt(id: string): number {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return (Math.abs(hash) % 13) - 6;
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Runs a Web Animation and resolves when it ends. Resolves at once when there is no element,
 * the browser has no Web Animations (tests) or the user prefers reduced motion; callers set the
 * final state themselves afterwards.
 */
export function play(
  el: Element | null | undefined,
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions,
): Promise<void> {
  if (!el || typeof el.animate !== 'function' || prefersReducedMotion()) return Promise.resolve();
  return el
    .animate(keyframes, { fill: 'forwards', easing: 'ease', ...options })
    .finished.then(() => undefined, () => undefined);
}

export function cancelAnimations(el: Element | null | undefined): void {
  if (el && typeof el.getAnimations === 'function') el.getAnimations().forEach((a) => a.cancel());
}

export const nextFrame = (): Promise<void> =>
  new Promise((resolve) => {
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => resolve());
    else resolve();
  });
