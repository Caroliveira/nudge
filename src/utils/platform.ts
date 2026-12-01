/**
 * Detects whether Nudge is running inside the Play Store app (a Trusted Web Activity).
 *
 * The app opens the site with `?source=twa`, and Chrome also sets an `android-app://` referrer
 * on that first load. Either signal is remembered for the session (sessionStorage is per tab,
 * so it never leaks into normal browsing in Chrome, which shares storage with the app).
 */
const SESSION_KEY = 'nudge_in_app';
const SOURCE_PARAM = 'source';
const SOURCE_VALUE = 'twa';

export const detectAppLaunch = (
  win: Pick<Window, 'location' | 'history' | 'sessionStorage'> = window,
  referrer: string = document.referrer,
): boolean => {
  try {
    if (win.sessionStorage.getItem(SESSION_KEY) === '1') return true;

    const params = new URLSearchParams(win.location.search);
    const fromApp = referrer.startsWith('android-app://') || params.get(SOURCE_PARAM) === SOURCE_VALUE;
    if (!fromApp) return false;

    win.sessionStorage.setItem(SESSION_KEY, '1');
    if (params.has(SOURCE_PARAM)) {
      params.delete(SOURCE_PARAM);
      const query = params.toString();
      win.history.replaceState(win.history.state, '', `${win.location.pathname}${query ? `?${query}` : ''}${win.location.hash}`);
    }
    return true;
  } catch {
    return false;
  }
};

export const isRunningInApp = (): boolean => {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
};
