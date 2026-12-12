import React from 'react';
import { PLAY_STORE_SITE_URL } from '../constants';

/** The main button of a page: opens Nudge on the Play Store (on Android, straight in the store's app). */
const PlayStoreLink: React.FC<{ children: React.ReactNode; href?: string }> = ({
  children,
  href = PLAY_STORE_SITE_URL,
}) => (
  <a
    href={href}
    className="inline-flex items-center justify-center py-4 px-8 bg-accent text-warm rounded-full text-lg font-medium shadow-sm hover:bg-accent/90 active:scale-95 transition"
  >
    {children}
  </a>
);

export default PlayStoreLink;
