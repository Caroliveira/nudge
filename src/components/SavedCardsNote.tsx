import React from 'react';
import { t } from '@/text';

/** For whoever used the web version here: the cards are still saved, and how to take them to the app. */
const SavedCardsNote: React.FC<{ count: number; className?: string }> = ({ count, className = '' }) => {
  if (count === 0) return null;
  return (
    <aside className={`bg-white rounded-2xl shadow-sm p-5 text-left max-w-md ${className}`}>
      <p className="font-semibold text-text mb-1">{t('savedCards.title', { count })}</p>
      <p className="text-[15px] text-soft leading-relaxed">{t('savedCards.body')}</p>
    </aside>
  );
};

export default SavedCardsNote;
