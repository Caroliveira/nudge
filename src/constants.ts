export const APP_ROUTES = {
  HOME: '/',
  PRIVACY: '/privacy',
} as const;

/** Public contact shown in the privacy policy and the footer. */
export const CONTACT_EMAIL = 'nudge@linaoliveira.dev';

/** The app on Android. The previous version (this site in a wrapper) and the native one share the id. */
export const ANDROID_PACKAGE = 'com.lina_oliveira.nudge.twa';
export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`;
/** The site's buttons tell the store where the install came from: src/utils/channel.ts. */

/** Where the web version kept the cards. The site only reads it, so /migrar can still hand them over. */
export const STORAGE_KEY = 'nudge_tasks';
