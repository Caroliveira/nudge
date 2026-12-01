import { describe, it, expect, beforeEach } from 'vitest';
import { detectAppLaunch, isRunningInApp } from './platform';

const fakeWindow = (url: string) => {
  const u = new URL(url);
  const replaced: string[] = [];
  return {
    win: {
      location: { search: u.search, pathname: u.pathname, hash: u.hash } as Location,
      history: { state: null, replaceState: (_s: unknown, _t: string, next: string) => replaced.push(next) } as unknown as History,
      sessionStorage: window.sessionStorage,
    },
    replaced,
  };
};

describe('detectAppLaunch', () => {
  beforeEach(() => window.sessionStorage.clear());

  it('is false for a normal browser visit', () => {
    const { win } = fakeWindow('https://nudge.test/');
    expect(detectAppLaunch(win, 'https://google.com/')).toBe(false);
    expect(isRunningInApp()).toBe(false);
  });

  it('detects the app from ?source=twa and strips the param', () => {
    const { win, replaced } = fakeWindow('https://nudge.test/?source=twa&x=1#top');
    expect(detectAppLaunch(win, '')).toBe(true);
    expect(replaced).toEqual(['/?x=1#top']);
    expect(isRunningInApp()).toBe(true);
  });

  it('detects the app from the android-app referrer', () => {
    const { win, replaced } = fakeWindow('https://nudge.test/');
    expect(detectAppLaunch(win, 'android-app://com.lina_oliveira.nudge.twa/')).toBe(true);
    expect(replaced).toEqual([]);
  });

  it('remembers the app launch for the rest of the session', () => {
    detectAppLaunch(fakeWindow('https://nudge.test/?source=twa').win, '');
    expect(detectAppLaunch(fakeWindow('https://nudge.test/picks').win, '')).toBe(true);
  });
});
