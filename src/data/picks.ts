/**
 * Creator's picks ("Achadinhos"): products the creator actually uses, with affiliate links.
 *
 * To add an item, append an entry to PICKS. Only `pt` is required in each text; other
 * languages fall back to Portuguese. Entries with `example: true` only show in `npm run dev`
 * and never in production builds, so they are safe to keep as templates.
 *
 * Picks only show to people using the app in one of the item's `languages` (default: only
 * Portuguese), because Brazilian store links are useless elsewhere. To show an item in other
 * languages too, set e.g. `languages: ['pt', 'en']` and add the matching texts.
 *
 * Everything here is static: no tracking, no network request. The affiliate tag lives in
 * the URL itself.
 */

export type PickLanguage = 'pt' | 'en' | 'es';

export type LocalizedText = { pt: string } & Partial<Record<Exclude<PickLanguage, 'pt'>, string>>;

export interface CreatorPick {
  id: string;
  title: LocalizedText;
  /** Why the creator likes it, in their own words. */
  note?: LocalizedText;
  /** Full affiliate URL (https only). */
  url: string;
  /** Store name shown on the button, e.g. "Amazon", "Mercado Livre". */
  store: string;
  /** App languages this pick is shown in. Defaults to Portuguese only. */
  languages?: PickLanguage[];
  /** Dev-only placeholder: hidden in production builds. */
  example?: boolean;
}

export const PICKS: CreatorPick[] = [
  {
    id: 'example-water-bottle',
    example: true,
    title: {
      pt: 'Garrafa térmica de 1 litro',
      en: '1-liter insulated bottle',
      es: 'Botella térmica de 1 litro',
    },
    note: {
      pt: 'Fica na mesa o dia todo e me lembra de beber água.',
      en: 'It sits on my desk all day and reminds me to drink water.',
      es: 'Está en mi escritorio todo el día y me recuerda beber agua.',
    },
    url: 'https://www.amazon.com.br/',
    store: 'Amazon',
  },
  {
    id: 'example-pill-organizer',
    example: true,
    title: {
      pt: 'Porta-comprimidos semanal',
      en: 'Weekly pill organizer',
      es: 'Pastillero semanal',
    },
    note: {
      pt: 'Organizo no domingo e nunca mais esqueci as vitaminas.',
      en: 'I fill it on Sundays and never forget my vitamins anymore.',
    },
    url: 'https://www.mercadolivre.com.br/',
    store: 'Mercado Livre',
  },
];

const toPickLanguage = (language: string | undefined): PickLanguage | undefined =>
  language?.slice(0, 2) as PickLanguage | undefined;

export const localize = (text: LocalizedText, language: string | undefined): string => {
  const code = toPickLanguage(language);
  return (code && text[code]) || text.pt;
};

const isSafeUrl = (url: string): boolean => {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
};

const DEFAULT_PICK_LANGUAGES: PickLanguage[] = ['pt'];

interface VisiblePicksOptions {
  language: string | undefined;
  picks?: CreatorPick[];
  includeExamples?: boolean;
}

export const getVisiblePicks = ({
  language,
  picks = PICKS,
  includeExamples = import.meta.env.DEV,
}: VisiblePicksOptions): CreatorPick[] => {
  const code = toPickLanguage(language);
  return picks.filter(
    (p) =>
      (includeExamples || !p.example) &&
      isSafeUrl(p.url) &&
      !!code &&
      (p.languages ?? DEFAULT_PICK_LANGUAGES).includes(code),
  );
};
