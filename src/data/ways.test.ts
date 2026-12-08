import { describe, it, expect } from 'vitest';
import { t } from '@/text';
import { EffortLevel } from '../types';
import { DECK_LEVELS } from '../components/deck/deckConfig';
import { WAYS, findWay, isInDeck, wayCardTitle, wayTasks, wayText } from './ways';

describe('ways', () => {
  it('every way has its texts and three cards in each deck', () => {
    for (const way of WAYS) {
      for (const field of ['title', 'description', 'tip'] as const) {
        expect(wayText(way, field)).not.toBe(`ways.items.${way.id}.${field}`);
      }
      for (const card of way.cards) {
        expect(wayCardTitle(way, card)).not.toContain('ways.items');
      }
      for (const level of DECK_LEVELS) {
        expect(way.cards.filter((card) => card.level === level)).toHaveLength(3);
      }
    }
  });

  it('finds a way by id, and nothing for an unknown one', () => {
    expect(findWay('home')?.id).toBe('home');
    expect(findWay('nope')).toBeUndefined();
    expect(findWay(undefined)).toBeUndefined();
  });

  it('turns the chosen cards into new cards with their energy and frequency', () => {
    const way = findWay('home')!;
    let n = 0;
    const tasks = wayTasks(way, ['dishes', 'closet'], () => `id-${++n}`);

    expect(tasks).toEqual([
      { id: 'id-1', title: t('ways.items.home.cards.dishes'), level: EffortLevel.LOW, isCompleted: false, recurrenceInterval: 1, recurrenceUnit: 'days' },
      { id: 'id-2', title: t('ways.items.home.cards.closet'), level: EffortLevel.HIGH, isCompleted: false, recurrenceInterval: 1, recurrenceUnit: 'none' },
    ]);
  });

  it('knows a card is already in the deck by its title, whatever the case and spaces', () => {
    const tasks = [{ title: '  lavar a LOUÇA ' }];
    expect(isInDeck(tasks, 'Lavar a louça')).toBe(true);
    expect(isInDeck(tasks, 'Tirar o lixo')).toBe(false);
  });
});
