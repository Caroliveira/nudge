import React from 'react';
import { playStoreUrl, readChannel } from '../utils/channel';
import { countStoreTap, tapSource, type TapSource } from '../utils/storeTap';

/**
 * The main button of a page: opens Nudge on the Play Store (on Android, straight in the store's app),
 * telling it which channel brought the visit and, on a guide, which guide (`campaign`).
 * Each tap is counted by channel, or as `source` when the page is not about a channel.
 */
const PlayStoreLink: React.FC<{
  children: React.ReactNode;
  campaign?: string;
  source?: TapSource;
}> = ({ children, campaign, source }) => (
  <a
    href={playStoreUrl({ channel: readChannel(), campaign })}
    onClick={() => countStoreTap(source ?? tapSource(readChannel()))}
    className="inline-flex items-center justify-center py-4 px-8 bg-accent text-warm rounded-full text-lg font-medium shadow-sm hover:bg-accent/90 active:scale-95 transition"
  >
    {children}
  </a>
);

export default PlayStoreLink;
