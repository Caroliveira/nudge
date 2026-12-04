import { STORAGE_KEY } from '../constants';

/**
 * Hands this device's saved cards to the native app, which replaced this one on the Play Store. The app
 * opens /migrar with a one-time code; the page passes the saved store back through an intent the app
 * checks against that code. Lives only while the native app is in testing.
 */
export const MIGRATION_PATH = '/migrar';
export const NATIVE_PACKAGE = 'com.lina_oliveira.nudge.twa';

/** The code the app put after `#n=`, or null when the page was not opened by the app. */
export function migrationCode(hash: string): string | null {
  const code = new URLSearchParams(hash.replace(/^#/, '')).get('n');
  return code && code.trim() ? code : null;
}

/** What this version saved, exactly as stored, read before anything can write over it. */
export function savedStore(storage: Pick<Storage, 'getItem'> = window.localStorage): string | null {
  try {
    return storage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** How many cards the saved store holds (0 when there is nothing readable). */
export function savedCardCount(saved: string | null): number {
  if (!saved) return 0;
  try {
    const tasks = JSON.parse(saved)?.state?.tasks;
    return Array.isArray(tasks) ? tasks.length : 0;
  } catch {
    return 0;
  }
}

/** The intent that opens the native app (and only it) with the code and the saved store. */
export function handoffUrl(code: string, saved: string): string {
  const extra = (name: string, value: string) => `S.${name}=${encodeURIComponent(value)};`;
  return `intent://versao-anterior#Intent;scheme=nudge;package=${NATIVE_PACKAGE};${extra('n', code)}${extra('dados', saved)}end`;
}
