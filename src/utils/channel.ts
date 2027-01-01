import { PLAY_STORE_URL } from '../constants';

/**
 * Where a visit came from, for the Play Store button. Each place the site is shared gets its own link,
 * `https://nudge.linaoliveira.dev/?ref=<channel>` (lowercase letters, digits and hyphens), and the store
 * button passes the channel on as the install's UTM source, so Play Console shows installs by channel.
 * Without one, the source is `site`.
 *
 * The channel is kept for the session (per tab), so it survives a click to a guide. It goes into the store
 * link and picks which count a tap on the button adds to (`storeTap.ts`).
 */
export const CHANNEL_PARAM = 'ref';
const SESSION_KEY = 'nudge_ref';
const VALID = /^[a-z0-9][a-z0-9-]{0,29}$/;

type ChannelWindow = Pick<Window, 'location' | 'sessionStorage'>;

export function readChannel(
  win: ChannelWindow | undefined = typeof window === 'undefined' ? undefined : window,
): string | undefined {
  if (!win) return undefined;
  const fromUrl = new URLSearchParams(win.location.search).get(CHANNEL_PARAM)?.toLowerCase();
  try {
    if (fromUrl && VALID.test(fromUrl)) {
      win.sessionStorage.setItem(SESSION_KEY, fromUrl);
      return fromUrl;
    }
    const kept = win.sessionStorage.getItem(SESSION_KEY);
    return kept && VALID.test(kept) ? kept : undefined;
  } catch {
    // Storage is off limits: the channel still counts on this page.
    return fromUrl && VALID.test(fromUrl) ? fromUrl : undefined;
  }
}

/** The store link of a site button: the channel (or `site`) and, on a guide, the guide as the campaign. */
export function playStoreUrl({
  channel,
  campaign,
}: { channel?: string; campaign?: string } = {}): string {
  const utm = `utm_source=${channel ?? 'site'}${campaign ? `&utm_campaign=${campaign}` : ''}`;
  return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(utm)}`;
}
