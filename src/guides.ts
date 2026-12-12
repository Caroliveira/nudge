/**
 * The guides: one page per real search (Google suggestions, 12/12/2026), with the answer on top, the steps,
 * the questions people ask and the Play Store button. Their texts live in pt.ts under `guides.<id>`.
 */
export interface Guide {
  id: 'casa' | 'diarias' | 'tdah';
  path: string;
  /** For sitemap.xml: when the text last changed (YYYY-MM-DD). */
  updated: string;
}

export const GUIDES: readonly Guide[] = [
  { id: 'casa', path: '/organizar-tarefas-de-casa', updated: '2026-12-12' },
  { id: 'diarias', path: '/app-de-tarefas-diarias-gratis', updated: '2026-12-12' },
  { id: 'tdah', path: '/app-de-tarefas-para-tdah', updated: '2026-12-12' },
];

export interface GuideQuestion {
  question: string;
  answer: string;
}
