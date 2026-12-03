import { describe, it, expect } from 'vitest';
import { getVisiblePicks, type CreatorPick } from './picks';

const base: CreatorPick = {
  id: 'a',
  title: 'Garrafa',
  url: 'https://example.com/a',
  store: 'Amazon',
};

describe('getVisiblePicks', () => {
  const example: CreatorPick = { ...base, id: 'ex', example: true };

  it('hides example picks outside dev', () => {
    const ids = getVisiblePicks({ picks: [base, example], includeExamples: false, inApp: false });
    expect(ids.map((p) => p.id)).toEqual(['a']);
  });

  it('shows example picks in dev', () => {
    expect(getVisiblePicks({ picks: [base, example], includeExamples: true, inApp: false })).toHaveLength(2);
  });

  it('drops picks without a valid https URL', () => {
    const unsafe = [
      { ...base, id: 'http', url: 'http://example.com' },
      { ...base, id: 'js', url: 'javascript:alert(1)' },
      { ...base, id: 'bad', url: 'not a url' },
    ];
    expect(getVisiblePicks({ picks: unsafe, includeExamples: true, inApp: false })).toEqual([]);
  });

  it('hides every pick inside the Play Store app', () => {
    expect(getVisiblePicks({ picks: [base], inApp: true })).toEqual([]);
  });
});
