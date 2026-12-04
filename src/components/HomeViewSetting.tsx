import React from 'react';
import { Check, Layers, ListChecks, Rows3, LucideIcon } from 'lucide-react';
import { t } from '@/text';
import { useStore } from '../store/useStore';
import { HomeView } from '../types';

const OPTIONS: { view: HomeView; icon: LucideIcon }[] = [
  { view: 'both', icon: Rows3 },
  { view: 'energy', icon: Layers },
  { view: 'suggested', icon: ListChecks },
];

/** "Tela inicial": the energy decks and "Sugeridas do dia", or only one of them. One choice, like a radio group. */
const HomeViewSetting: React.FC = () => {
  const homeView = useStore((state) => state.homeView);
  const setHomeView = useStore((state) => state.setHomeView);

  return (
    <section className="flex flex-col gap-2">
      <h2 id="home-view-title" className="text-sm font-semibold text-soft px-1">{t('settings.home.title')}</h2>
      <ul role="radiogroup" aria-labelledby="home-view-title" className="bg-white rounded-2xl shadow-sm overflow-hidden divide-y divide-surface">
        {OPTIONS.map(({ view, icon: Icon }) => {
          const selected = homeView === view;
          return (
            <li key={view}>
              <button
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setHomeView(view)}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-surface/40 cursor-pointer"
              >
                <span className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center bg-accent/10 text-accent">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-semibold leading-snug text-text">{t(`settings.home.${view}`)}</span>
                  <span className="block text-sm text-soft mt-0.5">{t(`settings.home.${view}Description`)}</span>
                </span>
                <span
                  className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selected ? 'bg-accent border-accent text-white' : 'border-surface'
                  }`}
                  aria-hidden="true"
                >
                  {selected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default HomeViewSetting;
