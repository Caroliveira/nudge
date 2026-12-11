import { describe, it, expect, vi } from 'vitest';
import { readFileSync } from 'fs';

const source = readFileSync('public/sw.js', 'utf8');

/** Runs public/sw.js with stand-ins for what a service worker sees, up to the end of `activate`. */
const activate = async (urls: string[]) => {
  const done: string[] = [];
  const listeners: Record<string, (event: { waitUntil: (work: Promise<unknown>) => void }) => void> = {};
  const pages = urls.map((url) => ({ url, navigate: vi.fn(async () => { done.push(`reload ${url}`); }) }));
  const self = {
    addEventListener: (name: string, listener: (typeof listeners)[string]) => { listeners[name] = listener; },
    skipWaiting: vi.fn(),
    registration: { unregister: async () => { done.push('unregister'); } },
    clients: { matchAll: async () => pages },
  };
  const caches = { keys: async () => ['precache'], delete: async (name: string) => { done.push(`delete ${name}`); } };
  new Function('self', 'caches', source)(self, caches);

  let work: Promise<unknown> = Promise.resolve();
  listeners.install({ waitUntil: () => {} });
  listeners.activate({ waitUntil: (promise) => { work = promise; } });
  await work;
  return { done, self };
};

describe('sw.js', () => {
  it('drops the cached web version, unregisters and only then reloads the open pages', async () => {
    const { done, self } = await activate(['https://nudge.test/?source=twa']);
    expect(self.skipWaiting).toHaveBeenCalled();
    expect(done).toEqual(['delete precache', 'unregister', 'reload https://nudge.test/?source=twa']);
  });

  it('does not interrupt the hand-off of the cards', async () => {
    const { done } = await activate(['https://nudge.test/migrar#n=code']);
    expect(done).toEqual(['delete precache', 'unregister']);
  });
});
