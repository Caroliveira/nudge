import { describe, it, expect } from 'vitest';
import { Decks, PreviewAction, previewReducer, startPreview } from './previewState';

const decks: Decks = { low: ['a', 'b', 'c'], medium: ['d'], high: [] };
const run = (...actions: PreviewAction[]) => actions.reduce(previewReducer, startPreview(decks));

describe('previewReducer', () => {
  it('opens a deck, but not an empty one nor a second one', () => {
    expect(run({ type: 'open', level: 'low' }).open).toBe('low');
    expect(run({ type: 'open', level: 'high' }).open).toBeNull();
    expect(run({ type: 'open', level: 'low' }, { type: 'open', level: 'medium' }).open).toBe('low');
  });

  it('puts the card at the bottom of the deck when asked for another', () => {
    const state = run({ type: 'open', level: 'low' }, { type: 'other' });
    expect(state.decks.low).toEqual(['b', 'c', 'a']);
    expect(state).toMatchObject({ open: 'low', done: [], turn: 2 });
  });

  it('has no other card to give when one is left', () => {
    const state = run({ type: 'open', level: 'medium' });
    expect(previewReducer(state, { type: 'other' })).toBe(state);
  });

  it('moves a done card from the deck to the pile', () => {
    const state = run({ type: 'open', level: 'low' }, { type: 'done' });
    expect(state).toMatchObject({ open: null, done: ['low'] });
    expect(state.decks.low).toEqual(['b', 'c']);
  });

  it('closes without touching the deck', () => {
    expect(run({ type: 'open', level: 'low' }, { type: 'close' })).toMatchObject({ open: null, decks, done: [] });
  });

  it('ignores card actions while no card is open', () => {
    const state = startPreview(decks);
    expect(previewReducer(state, { type: 'done' })).toBe(state);
  });

  it('starts over', () => {
    expect(run({ type: 'open', level: 'low' }, { type: 'done' }, { type: 'restart', decks })).toEqual(startPreview(decks));
  });
});
