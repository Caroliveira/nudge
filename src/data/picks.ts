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

import { isRunningInApp } from '../utils/platform';

export type PickLanguage = 'pt' | 'en' | 'es';

export type LocalizedText = { pt: string } & Partial<Record<Exclude<PickLanguage, 'pt'>, string>>;

export interface CreatorPick {
  id: string;
  /** Product name. Shown small under the headline, or as the heading when there is none. */
  title: LocalizedText;
  /** The problem it solves, e.g. "Pra limpar o vidro do box". Shown as the heading. */
  headline?: LocalizedText;
  /** Why the creator likes it, in their own words. Wrap words in **double asterisks** for bold. */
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
    id: 'lysoform-lavanda',
    headline: { pt: 'Lenço desinfetante caseiro' },
    title: { pt: 'Desinfetante Lysoform Lavanda 1 litro' },
    note: {
      pt: 'Meu truque: compre o lenço umedecido mais barato que encontrar e despeje um bocado de Lysoform dentro do pacote. Pronto, vira um **lenço desinfetante pra tudo**: vaso sanitário, pia, bancada, maçaneta, interruptor. Sai bem mais barato que os lenços desinfetantes prontos. Só não misture com outros produtos de limpeza.',
    },
    url: 'https://www.amazon.com.br/dp/B07VVP26S7?tag=tremquesortei-20&linkCode=ll2&linkId=b3398f0be151693229589e5f38abcaf4',
    store: 'Amazon',
  },
  {
    id: 'pano-scott-duramax',
    headline: { pt: 'Pra limpar sem deixar pelo' },
    title: { pt: 'Pano Multiuso Scott Duramax (rolo)' },
    note: {
      pt: '**Pra quem tem pet**, nenhum pano de microfibra serve de verdade: sempre deixa pelo. Depois que aprendi a usar esse pano, minha vida ficou com um estresse a menos.',
    },
    url: 'https://www.amazon.com.br/dp/B07V7H5VHK?tag=tremquesortei-20&linkCode=ll2&linkId=dbe49c3f489cea40fa188f768181efe8',
    store: 'Amazon',
  },
  {
    id: 'esponja-magica-tekbond',
    headline: { pt: 'Pra limpar o vidro do box' },
    title: { pt: 'Esponja Mágica Tekbond' },
    note: {
      pt: 'A melhor coisa que já usei pra **limpar a gordura do vidro do box sem esforço**. É só seguir a instrução de uso da embalagem e depois puxar a água com um rodinho.',
    },
    url: 'https://www.amazon.com.br/dp/B07QTKQDJP?tag=tremquesortei-20&linkCode=ll2&linkId=b87d8505fa73185de36b971ee0702385',
    store: 'Amazon',
  },
  {
    id: 'querosene-tudo-limpinho',
    headline: { pt: 'Pra casa ficar com cheirinho de limpeza' },
    title: { pt: 'Querosene Desengordurante Tudo Limpinho' },
    note: {
      pt: 'Puro, o cheiro dele pode ser forte, mas usando diluído sua casa fica com um **cheirinho e sensação de limpeza muito gostoso**.',
    },
    url: 'https://www.amazon.com.br/dp/B0GZWKN7M8?tag=tremquesortei-20&linkCode=ll2&linkId=ed42bb4409bec9cb946a382c7242807e',
    store: 'Amazon',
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
  /**
   * Inside the Play Store app, picks stay hidden: Amazon Associates only pays for links in
   * mobile apps it has approved. Remove this once the app is an "Aplicativo Móvel Aprovado".
   */
  inApp?: boolean;
}

export const getVisiblePicks = ({
  language,
  picks = PICKS,
  includeExamples = import.meta.env.DEV,
  inApp = isRunningInApp(),
}: VisiblePicksOptions): CreatorPick[] => {
  if (inApp) return [];
  const code = toPickLanguage(language);
  return picks.filter(
    (p) =>
      (includeExamples || !p.example) &&
      isSafeUrl(p.url) &&
      !!code &&
      (p.languages ?? DEFAULT_PICK_LANGUAGES).includes(code),
  );
};
