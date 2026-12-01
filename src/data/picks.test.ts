import { describe, it, expect } from 'vitest';
import { getVisiblePicks, localize, type CreatorPick } from './picks';

const base: CreatorPick = {
  id: 'a',
  title: { pt: 'Garrafa', en: 'Bottle' },
  url: 'https://example.com/a',
  store: 'Amazon',
};

describe('localize', () => {
  it('uses the requested language when available', () => {
    expect(localize(base.title, 'en')).toBe('Bottle');
    expect(localize(base.title, 'en-US')).toBe('Bottle');
  });

  it('falls back to Portuguese', () => {
    expect(localize(base.title, 'es')).toBe('Garrafa');
    expect(localize(base.title, undefined)).toBe('Garrafa');
  });
});

describe('getVisiblePicks', () => {
  const example: CreatorPick = { ...base, id: 'ex', example: true };

  it('hides example picks outside dev', () => {
    const ids = getVisiblePicks({ language: 'pt', picks: [base, example], includeExamples: false });
    expect(ids.map((p) => p.id)).toEqual(['a']);
  });

  it('shows example picks in dev', () => {
    expect(getVisiblePicks({ language: 'pt', picks: [base, example], includeExamples: true })).toHaveLength(2);
  });

  it('drops picks without a valid https URL', () => {
    const unsafe = [
      { ...base, id: 'http', url: 'http://example.com' },
      { ...base, id: 'js', url: 'javascript:alert(1)' },
      { ...base, id: 'bad', url: 'not a url' },
    ];
    expect(getVisiblePicks({ language: 'pt', picks: unsafe, includeExamples: true })).toEqual([]);
  });

  it('shows picks only in Portuguese by default', () => {
    expect(getVisiblePicks({ language: 'pt-BR', picks: [base] })).toHaveLength(1);
    expect(getVisiblePicks({ language: 'en', picks: [base] })).toEqual([]);
    expect(getVisiblePicks({ language: 'es', picks: [base] })).toEqual([]);
    expect(getVisiblePicks({ language: undefined, picks: [base] })).toEqual([]);
  });

  it('respects the languages a pick opts into', () => {
    const global: CreatorPick = { ...base, id: 'g', languages: ['pt', 'en'] };
    expect(getVisiblePicks({ language: 'en', picks: [global] })).toHaveLength(1);
    expect(getVisiblePicks({ language: 'es', picks: [global] })).toEqual([]);
  });

  it('hides every pick inside the Play Store app', () => {
    expect(getVisiblePicks({ language: 'pt', picks: [base], inApp: true })).toEqual([]);
  });
});
