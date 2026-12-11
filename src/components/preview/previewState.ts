import { Level } from '../../levels';

/** Example cards per deck; the first one is on top. */
export type Decks = Record<Level, readonly string[]>;

export interface PreviewState {
  decks: Decks;
  /** The deck whose top card is face up. */
  open: Level | null;
  /** The level of each card done, in order. */
  done: readonly Level[];
  /** Goes up with every card turned, so each one gets its own animation. */
  turn: number;
}

export type PreviewAction =
  | { type: 'open'; level: Level }
  | { type: 'other' }
  | { type: 'done' }
  | { type: 'close' }
  | { type: 'restart'; decks: Decks };

export const startPreview = (decks: Decks): PreviewState => ({ decks, open: null, done: [], turn: 0 });

/** The rules of the app's home screen, in short: draw a card, do it or ask for another one. */
export function previewReducer(state: PreviewState, action: PreviewAction): PreviewState {
  if (action.type === 'restart') return startPreview(action.decks);
  if (action.type === 'open') {
    const canOpen = state.open === null && state.decks[action.level].length > 0;
    return canOpen ? { ...state, open: action.level, turn: state.turn + 1 } : state;
  }

  const { open } = state;
  if (open === null) return state;
  const [top, ...rest] = state.decks[open];

  switch (action.type) {
    case 'other':
      // The card goes to the bottom of its deck.
      return rest.length > 0
        ? { ...state, decks: { ...state.decks, [open]: [...rest, top] }, turn: state.turn + 1 }
        : state;
    case 'done':
      return { ...state, decks: { ...state.decks, [open]: rest }, open: null, done: [...state.done, open] };
    case 'close':
      return { ...state, open: null };
  }
}
