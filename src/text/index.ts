import { pt } from './pt';

type Options = { count?: number } & Record<string, string | number | undefined>;

const lookup = (key: string): unknown =>
  key.split('.').reduce<unknown>((value, part) => (value as Record<string, unknown> | undefined)?.[part], pt);

/**
 * Returns the Portuguese text for `key` (a dotted path in pt.ts), filling `{{name}}` from
 * `options`. With `count` other than 1, uses the `<key>_other` plural when there is one.
 * An unknown key comes back as the key itself, so a typo shows up on screen.
 */
export function t(key: string, options?: Options): string {
  let value = lookup(key);
  if (options?.count !== undefined && options.count !== 1) {
    const plural = lookup(`${key}_other`);
    if (typeof plural === 'string') value = plural;
  }
  if (typeof value !== 'string') return key;
  if (!options) return value;
  return value.replace(/\{\{(\w+)\}\}/g, (match, name: string) =>
    options[name] !== undefined ? String(options[name]) : match,
  );
}

/** For texts that are lists or objects, like the encouragements or the privacy sections. */
export function tList<T>(key: string): T {
  return lookup(key) as T;
}
