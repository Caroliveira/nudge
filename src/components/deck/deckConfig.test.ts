import { describe, it, expect, vi, afterEach } from 'vitest';
import { PILE, cancelAnimations, pileOffset, pileTilt, play, prefersReducedMotion } from './deckConfig';

describe('deckConfig', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('centres the pile and keeps it inside its width when it grows', () => {
    expect(pileOffset(0, 1)).toBe(0);
    expect(pileOffset(0, 2)).toBe(-PILE.step / 2);
    expect(pileOffset(1, 2)).toBe(PILE.step / 2);

    const count = 30;
    const span = pileOffset(count - 1, count) - pileOffset(0, count);
    expect(span).toBeCloseTo(PILE.width - PILE.cardWidth);
  });

  it('gives each card a small tilt that stays the same between renders', () => {
    const tilt = pileTilt('task-1');
    expect(pileTilt('task-1')).toBe(tilt);
    expect(Math.abs(tilt)).toBeLessThanOrEqual(6);
  });

  it('resolves right away when there is nothing to animate', async () => {
    await expect(play(null, [], { duration: 100 })).resolves.toBeUndefined();
    await expect(play(document.createElement('div'), [], { duration: 100 })).resolves.toBeUndefined();
    expect(() => cancelAnimations(null)).not.toThrow();
  });

  it('skips animations when the user prefers reduced motion', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    expect(prefersReducedMotion()).toBe(true);

    const el = document.createElement('div');
    const animate = vi.fn();
    Object.assign(el, { animate });
    await play(el, [], { duration: 100 });
    expect(animate).not.toHaveBeenCalled();
  });

  it('runs the animation and cancels it on request', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    const cancel = vi.fn();
    const el = document.createElement('div');
    const animate = vi.fn(() => ({ finished: Promise.resolve() }));
    Object.assign(el, { animate, getAnimations: () => [{ cancel }] });

    await play(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 100 });
    expect(animate).toHaveBeenCalledWith(
      [{ opacity: 0 }, { opacity: 1 }],
      expect.objectContaining({ duration: 100, fill: 'forwards' }),
    );

    cancelAnimations(el);
    expect(cancel).toHaveBeenCalled();
  });
});
