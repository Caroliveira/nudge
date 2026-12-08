/**
 * "Jeitos de usar": example decks to borrow from. Each way lists its cards by energy; the texts
 * (title, description, tip and each card's title) live in pt.ts under `ways.items.<id>`.
 */

import { t } from '@/text';
import { EffortLevel, RecurringUnit, Task } from '../types';

export interface WayCard {
  /** Key of the card's title in `ways.items.<way>.cards`. */
  key: string;
  level: EffortLevel;
  /** How often it comes back; a card without it is done once. */
  every?: [number, RecurringUnit];
}

export interface Way {
  id: string;
  /** How the creator uses the app herself: listed first, with a badge. */
  creator?: boolean;
  cards: WayCard[];
}

const { LOW, MEDIUM, HIGH } = EffortLevel;

export const WAYS: Way[] = [
  {
    id: 'steps',
    creator: true,
    cards: [
      { key: 'sortLaundry', level: LOW, every: [1, 'weeks'] },
      { key: 'window', level: LOW, every: [1, 'days'] },
      { key: 'gatherPapers', level: LOW },
      { key: 'washLaundry', level: MEDIUM, every: [1, 'weeks'] },
      { key: 'desk', level: MEDIUM, every: [1, 'weeks'] },
      { key: 'readPapers', level: MEDIUM },
      { key: 'hangLaundry', level: HIGH, every: [1, 'weeks'] },
      { key: 'bedroom', level: HIGH, every: [1, 'months'] },
      { key: 'filePapers', level: HIGH },
    ],
  },
  {
    id: 'home',
    cards: [
      { key: 'dishes', level: LOW, every: [1, 'days'] },
      { key: 'trash', level: LOW, every: [2, 'days'] },
      { key: 'plants', level: LOW, every: [3, 'days'] },
      { key: 'laundry', level: MEDIUM, every: [1, 'weeks'] },
      { key: 'groceries', level: MEDIUM, every: [1, 'weeks'] },
      { key: 'sheets', level: MEDIUM, every: [2, 'weeks'] },
      { key: 'bathroom', level: HIGH, every: [1, 'weeks'] },
      { key: 'fridge', level: HIGH, every: [1, 'months'] },
      { key: 'closet', level: HIGH },
    ],
  },
  {
    id: 'study',
    cards: [
      { key: 'flashcards', level: LOW, every: [1, 'days'] },
      { key: 'material', level: LOW, every: [1, 'weeks'] },
      { key: 'notes', level: LOW, every: [1, 'weeks'] },
      { key: 'lecture', level: MEDIUM, every: [2, 'days'] },
      { key: 'chapter', level: MEDIUM, every: [1, 'weeks'] },
      { key: 'exercises', level: MEDIUM, every: [1, 'weeks'] },
      { key: 'summary', level: HIGH, every: [1, 'weeks'] },
      { key: 'essay', level: HIGH },
      { key: 'exam', level: HIGH },
    ],
  },
  {
    id: 'self',
    cards: [
      { key: 'medicine', level: LOW, every: [1, 'days'] },
      { key: 'stretch', level: LOW, every: [1, 'days'] },
      { key: 'message', level: LOW, every: [1, 'weeks'] },
      { key: 'walk', level: MEDIUM, every: [2, 'days'] },
      { key: 'cook', level: MEDIUM, every: [1, 'weeks'] },
      { key: 'haircut', level: MEDIUM, every: [2, 'months'] },
      { key: 'gym', level: HIGH, every: [2, 'days'] },
      { key: 'mealPrep', level: HIGH, every: [1, 'weeks'] },
      { key: 'checkup', level: HIGH, every: [1, 'years'] },
    ],
  },
];

export const findWay = (id: string | undefined): Way | undefined => WAYS.find((way) => way.id === id);

export const wayText = (way: Way, field: 'title' | 'description' | 'tip') => t(`ways.items.${way.id}.${field}`);

export const wayCardTitle = (way: Way, card: WayCard) => t(`ways.items.${way.id}.cards.${card.key}`);

const sameTitle = (a: string, b: string) => a.trim().toLocaleLowerCase('pt-BR') === b.trim().toLocaleLowerCase('pt-BR');

/** Whether a card with this title is already in the deck, so the example is not added twice. */
export const isInDeck = (tasks: Pick<Task, 'title'>[], title: string) => tasks.some((task) => sameTitle(task.title, title));

/** The chosen example cards as new cards, ready to go into their decks. */
export function wayTasks(way: Way, keys: string[], makeId: () => string = () => crypto.randomUUID()): Task[] {
  return way.cards
    .filter((card) => keys.includes(card.key))
    .map((card) => ({
      id: makeId(),
      title: wayCardTitle(way, card),
      level: card.level,
      isCompleted: false,
      recurrenceInterval: card.every?.[0] ?? 1,
      recurrenceUnit: card.every?.[1] ?? 'none',
    }));
}
