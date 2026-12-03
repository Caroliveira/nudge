import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { t } from '@/text';
import { useStore } from '../store/useStore';
import SettingsRow from './SettingsRow';

/** "Apagar tudo": asks once, in place, before every card and the streak are gone. */
const ResetData: React.FC = () => {
  const tasks = useStore((state) => state.tasks);
  const currentStreak = useStore((state) => state.currentStreak);
  const bestStreak = useStore((state) => state.bestStreak);
  const resetAll = useStore((state) => state.resetAll);
  const [asking, setAsking] = useState(false);
  const [done, setDone] = useState(false);

  const hasData = tasks.length > 0 || currentStreak > 0 || bestStreak > 0;

  if (asking) {
    return (
      <li className="px-4 py-3.5 flex flex-col gap-3 bg-red-50/60" role="alertdialog" aria-label={t('settings.reset.title')}>
        <p className="text-sm text-text">{t('settings.reset.confirm', { count: tasks.length })}</p>
        <div className="flex gap-2">
          <button
            type="button"
            autoFocus
            onClick={() => setAsking(false)}
            className="flex-1 rounded-full bg-surface px-4 py-2.5 text-sm font-semibold text-text cursor-pointer"
          >
            {t('settings.reset.no')}
          </button>
          <button
            type="button"
            onClick={() => { resetAll(); setAsking(false); setDone(true); }}
            className="flex-1 rounded-full bg-red-700 px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            {t('settings.reset.yes')}
          </button>
        </div>
      </li>
    );
  }

  return (
    <li>
      <SettingsRow
        icon={Trash2}
        title={t('settings.reset.title')}
        description={t(done ? 'settings.reset.done' : 'settings.reset.description')}
        onClick={() => setAsking(true)}
        disabled={!hasData}
        danger
      />
    </li>
  );
};

export default ResetData;
