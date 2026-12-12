import { describe, it, expect, beforeEach } from 'vitest';
import { playStoreUrl, readChannel } from './channel';

const STORE = 'https://play.google.com/store/apps/details?id=com.lina_oliveira.nudge.twa&referrer=';

const fakeWindow = (search: string, storage: Storage = window.sessionStorage) => ({
  location: { search } as Location,
  sessionStorage: storage,
});

describe('readChannel', () => {
  beforeEach(() => window.sessionStorage.clear());

  it('has no channel for a visit without ?ref', () => {
    expect(readChannel(fakeWindow(''))).toBeUndefined();
  });

  it('takes ?ref and keeps it for the next pages of the visit', () => {
    expect(readChannel(fakeWindow('?ref=instagram'))).toBe('instagram');
    expect(readChannel(fakeWindow('?other=1'))).toBe('instagram');
  });

  it('lets a newer ?ref replace the kept one, in lowercase', () => {
    readChannel(fakeWindow('?ref=instagram'));
    expect(readChannel(fakeWindow('?ref=WhatsApp-Familia'))).toBe('whatsapp-familia');
  });

  it.each(['', 'a b', 'x'.repeat(31), '-start', 'utm_source=evil', '<script>'])(
    'ignores ?ref=%s',
    (ref) => {
      expect(readChannel(fakeWindow(`?ref=${encodeURIComponent(ref)}`))).toBeUndefined();
    },
  );

  it('still counts the channel on the page when storage is off limits', () => {
    const blocked = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
    } as unknown as Storage;
    expect(readChannel(fakeWindow('?ref=bio', blocked))).toBe('bio');
    expect(readChannel(fakeWindow('', blocked))).toBeUndefined();
  });

  it('has no channel when there is no window (the build)', () => {
    expect(readChannel(undefined)).toBeUndefined();
  });
});

describe('playStoreUrl', () => {
  it('says the install came from the site when there is no channel', () => {
    expect(playStoreUrl()).toBe(`${STORE}utm_source%3Dsite`);
  });

  it('names the channel and the guide', () => {
    expect(playStoreUrl({ channel: 'instagram', campaign: 'tdah' })).toBe(
      `${STORE}utm_source%3Dinstagram%26utm_campaign%3Dtdah`,
    );
  });
});
