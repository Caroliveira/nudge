import { describe, it, expect, beforeEach, vi } from 'vitest';
import { isPreviousApp } from './platform';

const APP = 'android-app://com.lina_oliveira.nudge.twa/';

const fakeWindow = (search: string, { standalone = false } = {}) => ({
  location: { search } as Location,
  sessionStorage: window.sessionStorage,
  matchMedia: vi.fn((query: string) => ({ matches: standalone && query === '(display-mode: standalone)' }) as MediaQueryList),
});

describe('isPreviousApp', () => {
  beforeEach(() => window.sessionStorage.clear());

  it('is false for a visit in the browser', () => {
    expect(isPreviousApp(fakeWindow(''), 'https://google.com/')).toBe(false);
    expect(isPreviousApp(fakeWindow('?source=other'), '')).toBe(false);
  });

  it('is false for the site installed from the browser', () => {
    expect(isPreviousApp(fakeWindow('', { standalone: true }), '')).toBe(false);
  });

  it('knows the app by ?source=twa', () => {
    expect(isPreviousApp(fakeWindow('?source=twa'), '')).toBe(true);
  });

  it('knows its first releases by the referrer on a standalone display', () => {
    expect(isPreviousApp(fakeWindow('', { standalone: true }), APP)).toBe(true);
  });

  it('is false for a tab the native app opened, which has the same package', () => {
    expect(isPreviousApp(fakeWindow(''), APP)).toBe(false);
  });

  it('is false for a link tapped in another app', () => {
    expect(isPreviousApp(fakeWindow('', { standalone: true }), 'android-app://com.google.android.gm/')).toBe(false);
    expect(isPreviousApp(fakeWindow('', { standalone: true }), 'android-app://com.lina_oliveira.nudge.twa.other/')).toBe(false);
  });

  it('remembers the answer for the session', () => {
    isPreviousApp(fakeWindow('?source=twa'), '');
    expect(isPreviousApp(fakeWindow(''), '')).toBe(true);
  });

  it('still answers when storage is off limits', () => {
    const blocked = () => { throw new Error('blocked'); };
    const win = { ...fakeWindow('?source=twa'), sessionStorage: { getItem: blocked, setItem: blocked } as unknown as Storage };
    expect(isPreviousApp(win, '')).toBe(true);
    expect(isPreviousApp({ ...win, location: { search: '' } as Location }, '')).toBe(false);
  });
});
