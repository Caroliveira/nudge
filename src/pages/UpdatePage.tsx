import React from 'react';
import { t } from '@/text';
import DeckFan from '../components/DeckFan';
import PlayStoreLink from '../components/PlayStoreLink';
import SavedCardsNote from '../components/SavedCardsNote';

/** All the previous version of the Android app shows now: there is a new one, and where to get it. */
const UpdatePage: React.FC<{ cardCount: number }> = ({ cardCount }) => (
  <section className="flex-1 flex flex-col items-center justify-center gap-6 py-8 text-center">
    <DeckFan />
    <div className="flex flex-col gap-3">
      <h1 className="text-[1.7rem] leading-tight text-ink font-semibold tracking-tight text-balance">{t('update.title')}</h1>
      <p className="text-soft max-w-sm text-balance">{t('update.body')}</p>
    </div>
    <PlayStoreLink source="update">{t('update.button')}</PlayStoreLink>
    <SavedCardsNote count={cardCount} />
  </section>
);

export default UpdatePage;
