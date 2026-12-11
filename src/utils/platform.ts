import { ANDROID_PACKAGE } from '../constants';

/**
 * Tells whether the site was opened by the previous version of the Android app, the one that only wrapped
 * this site (a Trusted Web Activity). It is the one that has to be updated on the Play Store.
 *
 * It opens `/?source=twa`. Its first releases opened `/`, and those are told apart by the referrer Chrome
 * sets (`android-app://<package>`) plus the standalone display: the native app has the same package, but
 * opens pages in a browser tab. Other apps' referrers (a link tapped in Gmail, say) don't count.
 *
 * The answer is kept for the session (per tab, so it never leaks into Chrome, which shares storage with
 * the app). The web version used the same key, so it survives the reload public/sw.js asks for.
 */
const SESSION_KEY = 'nudge_in_app';
const SOURCE_PARAM = 'source';
const SOURCE_VALUE = 'twa';
const APP_REFERRER = `android-app://${ANDROID_PACKAGE}`;

type AppWindow = Pick<Window, 'location' | 'sessionStorage' | 'matchMedia'>;

const remembered = (win: AppWindow): boolean => {
  try {
    return win.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
};

const remember = (win: AppWindow) => {
  try {
    win.sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // Storage is off limits: this page still knows, the next one will ask again.
  }
};

export const isPreviousApp = (win: AppWindow = window, referrer: string = document.referrer): boolean => {
  if (remembered(win)) return true;

  const fromParam = new URLSearchParams(win.location.search).get(SOURCE_PARAM) === SOURCE_VALUE;
  const fromReferrer =
    (referrer === APP_REFERRER || referrer.startsWith(`${APP_REFERRER}/`)) &&
    win.matchMedia('(display-mode: standalone)').matches;
  if (!fromParam && !fromReferrer) return false;

  remember(win);
  return true;
};
