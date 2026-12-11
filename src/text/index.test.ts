import { describe, it, expect } from 'vitest';
import { t, tList } from './index';

describe('t', () => {
  it('returns the Portuguese text for a key', () => {
    expect(t('back')).toBe('Voltar');
  });

  it('fills values in', () => {
    expect(t('migrate.found', { count: 1 })).toBe('Encontramos 1 carta neste aparelho.');
  });

  it('uses the plural when count is not 1', () => {
    expect(t('migrate.bring', { count: 1 })).toBe('Levar 1 carta para o app');
    expect(t('migrate.bring', { count: 3 })).toBe('Levar 3 cartas para o app');
    expect(t('migrate.bring', { count: 0 })).toBe('Levar 0 cartas para o app');
  });

  it('keeps the singular when a key has no plural form', () => {
    expect(t('back', { count: 4 })).toBe('Voltar');
  });

  it('shows the key itself when it does not exist', () => {
    expect(t('nope.missing')).toBe('nope.missing');
    expect(t('landing')).toBe('landing');
  });

  it('leaves a placeholder alone when its value is missing', () => {
    expect(t('migrate.found_other')).toBe('Encontramos {{count}} cartas neste aparelho.');
  });
});

describe('tList', () => {
  it('returns lists as they are', () => {
    const sections = tList<{ title: string }[]>('privacy.sections');
    expect(Array.isArray(sections)).toBe(true);
    expect(sections[0].title).toBe('Seus dados ficam no seu aparelho');
  });
});
