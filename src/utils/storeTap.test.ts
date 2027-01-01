import { existsSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { countStoreTap, TAP_SOURCES, tapSource } from './storeTap';

afterEach(() => vi.unstubAllGlobals());

describe('tapSource', () => {
  it.each([
    [undefined, 'site'],
    ['instagram', 'instagram'],
    ['whatsapp', 'whatsapp'],
    ['anything-else', 'other'],
    ['update', 'other'],
  ])('counts the channel %s as %s', (channel, source) => {
    expect(tapSource(channel)).toBe(source);
  });

  it.each(TAP_SOURCES)('has a file to fetch for %s', (source) => {
    expect(existsSync(`public/taps/${source}.txt`)).toBe(true);
  });
});

describe('countStoreTap', () => {
  it('fetches the file of the source, past the cache and after the page is left', () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response());
    vi.stubGlobal('fetch', fetchMock);
    countStoreTap('instagram');
    expect(fetchMock).toHaveBeenCalledExactlyOnceWith('/taps/instagram.txt', {
      keepalive: true,
      cache: 'no-store',
    });
  });

  it('stays quiet when offline or without fetch', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    expect(() => countStoreTap('site')).not.toThrow();
    await Promise.resolve();
    vi.stubGlobal('fetch', undefined);
    expect(() => countStoreTap('site')).not.toThrow();
  });
});
