export const APP_ROUTES = {
  HOME: '/',
  PRIVACY: '/privacy',
} as const;

/** Public contact shown in the privacy policy and the footer. */
export const CONTACT_EMAIL = 'nudge@linaoliveira.dev';

/** The app on Android. The previous version (this site in a wrapper) and the native one share the id. */
export const ANDROID_PACKAGE = 'com.lina_oliveira.nudge.twa';
export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`;
/** The site's buttons: the store records installs that came from here (Play Console → user acquisition, by UTM). */
export const PLAY_STORE_SITE_URL = `${PLAY_STORE_URL}&referrer=utm_source%3Dsite`;

/** A guide's button also names the guide, so Play Console shows which page brought the install. */
export const playStoreGuideUrl = (guideId: string) =>
  `${PLAY_STORE_SITE_URL}${encodeURIComponent(`&utm_campaign=${guideId}`)}`;

/** Where the web version kept the cards. The site only reads it, so /migrar can still hand them over. */
export const STORAGE_KEY = 'nudge_tasks';
