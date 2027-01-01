/**
 * Counts taps on the Play Store button with no server, cookie or identifier: each tap fetches a tiny fixed
 * file of this site, and Cloudflare's own request count per address says how many there were.
 * Every source here needs its file in `public/taps/`. A channel without one counts as `other`, so what
 * someone writes in `?ref=` never becomes an address.
 */
export const TAP_SOURCES = ['site', 'instagram', 'whatsapp', 'portfolio', 'other', 'update'] as const;
export type TapSource = (typeof TAP_SOURCES)[number];

export function tapSource(channel?: string): TapSource {
  if (!channel) return 'site';
  // `update` is the notice shown in the old app, never a channel.
  return TAP_SOURCES.find((source) => source === channel && source !== 'update') ?? 'other';
}

/** Never delays or breaks the link: `keepalive` lets the request finish after the page is left. */
export function countStoreTap(source: TapSource): void {
  try {
    void fetch(`/taps/${source}.txt`, { keepalive: true, cache: 'no-store' }).catch(() => undefined);
  } catch {
    // Without fetch, the tap just goes uncounted.
  }
}
