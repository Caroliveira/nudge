import React from 'react';
import { t, tList } from '@/text';
import { LEVELS, LEVEL_COLORS } from '../levels';
import PlayStoreLink from '../components/PlayStoreLink';
import SavedCardsNote from '../components/SavedCardsNote';
import SiteFooter from '../components/SiteFooter';
import HomePreview from '../components/preview/HomePreview';

interface Feature {
  title: string;
  body: string;
}

const LandingPage: React.FC<{ cardCount: number }> = ({ cardCount }) => (
  <div className="w-full max-w-5xl mx-auto">
    <p className="pt-2 flex items-center gap-2.5 text-2xl font-bold tracking-tight text-ink">
      <img src="/logo.svg" alt="" width={40} height={36} />
      Nudge
    </p>

    <section className="grid items-center gap-10 pt-7 pb-10 md:grid-cols-[1.2fr_1fr] md:pt-4 md:pb-14">
      <div className="flex flex-col items-start gap-5">
        <h1 className="text-4xl md:text-5xl leading-[1.1] font-semibold tracking-tight text-ink text-balance">
          {t('landing.title')}
        </h1>
        <p className="text-lg text-soft leading-relaxed max-w-lg">{t('landing.subtitle')}</p>
        <PlayStoreLink>{t('landing.download')}</PlayStoreLink>
        <p className="text-sm text-soft">{t('landing.free')}</p>
        {/* Only on phones: the cards can only go to the Android app. */}
        <SavedCardsNote count={cardCount} className="md:hidden" />
      </div>
      <HomePreview />
    </section>

    <ul className="grid gap-4 md:grid-cols-3">
      {tList<Feature[]>('landing.features').map(({ title, body }, index) => (
        <li
          key={title}
          className="deck-front-tint rounded-2xl shadow-sm p-6"
          style={{ '--c': LEVEL_COLORS[LEVELS[index % LEVELS.length]] } as React.CSSProperties}
        >
          <h2 className="text-lg font-semibold tracking-tight text-text mb-1.5">{title}</h2>
          <p className="text-[15px] text-text/80 leading-relaxed">{body}</p>
        </li>
      ))}
    </ul>

    <SiteFooter />
  </div>
);

export default LandingPage;
