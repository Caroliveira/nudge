import { describe, it, expect } from 'vitest';
import { t, tList } from './index';

describe('t', () => {
  it('returns the Portuguese text for a key', () => {
    expect(t('settings.title')).toBe('Configurações');
  });

  it('fills values in', () => {
    expect(t('deck.catalog.complete', { title: 'Regar' })).toBe('Concluir: Regar');
  });

  it('uses the plural when count is not 1', () => {
    expect(t('report.streakCount', { count: 1 })).toBe('1 dia');
    expect(t('report.streakCount', { count: 3 })).toBe('3 dias');
    expect(t('report.streakCount', { count: 0 })).toBe('0 dias');
  });

  it('keeps the singular when a key has no plural form', () => {
    expect(t('deck.catalog.cardCount', { count: 4 })).toBe('4 cartas');
    expect(t('deck.catalog.cardCount', { count: 1 })).toBe('1 carta');
  });

  it('shows the key itself when it does not exist', () => {
    expect(t('nope.missing')).toBe('nope.missing');
    expect(t('settings')).toBe('settings');
  });

  it('leaves a placeholder alone when its value is missing', () => {
    expect(t('aria.emptyDeck', { label: 'Baixa' })).toBe('Baixa, {{status}}. Pôr uma carta');
  });
});

describe('tList', () => {
  it('returns lists as they are', () => {
    const sections = tList<{ title: string }[]>('privacy.sections');
    expect(Array.isArray(sections)).toBe(true);
    expect(sections[0].title).toBe('Seus dados ficam no seu aparelho');
  });
});
