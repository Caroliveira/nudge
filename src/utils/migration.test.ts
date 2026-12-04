import { describe, it, expect } from 'vitest';
import { handoffUrl, migrationCode, savedCardCount, savedStore } from './migration';

const saved = JSON.stringify({ state: { tasks: [{ id: 'a', title: 'Regar; já' }, { id: 'b', title: 'Ler' }] }, version: 0 });

describe('migration', () => {
  it('reads the code the app put after #n=', () => {
    expect(migrationCode('#n=abc-123')).toBe('abc-123');
    expect(migrationCode('')).toBeNull();
    expect(migrationCode('#n=')).toBeNull();
    expect(migrationCode('#x=1')).toBeNull();
  });

  it('counts the saved cards and treats anything else as none', () => {
    expect(savedCardCount(saved)).toBe(2);
    expect(savedCardCount(null)).toBe(0);
    expect(savedCardCount('not json')).toBe(0);
    expect(savedCardCount('{"state":{}}')).toBe(0);
  });

  it('reads the store as saved, and nothing when storage is off limits', () => {
    expect(savedStore({ getItem: (key) => (key === 'nudge_tasks' ? saved : null) })).toBe(saved);
    expect(savedStore({ getItem: () => { throw new Error('blocked'); } })).toBeNull();
  });

  it('builds an intent only the native app can take, with both values encoded', () => {
    const url = handoffUrl('abc', saved);
    expect(url.startsWith('intent://versao-anterior#Intent;scheme=nudge;package=com.lina_oliveira.nudge.twa;')).toBe(true);
    expect(url.endsWith(';end')).toBe(true);
    const extras = Object.fromEntries(
      url.split(';').filter((part) => part.startsWith('S.')).map((part) => {
        const [key, value] = part.slice(2).split('=');
        return [key, decodeURIComponent(value)];
      }),
    );
    expect(extras).toEqual({ n: 'abc', dados: saved });
  });
});
