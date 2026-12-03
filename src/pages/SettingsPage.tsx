import React from 'react';
import { ArrowLeft, ChevronRight, FileSpreadsheet, Gift, Languages, Palette } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { APP_ROUTES, SUPPORTED_LANGUAGES } from '../constants';
import { getVisiblePicks } from '../data/picks';
import { useStore } from '../store/useStore';
import { UiVariant } from '../types';

const UI_VARIANTS: UiVariant[] = ['classic', 'deck'];
import CsvExport from '@/components/CsvExport';
import CsvImport from '@/components/CsvImport';

const SettingsPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const uiVariant = useStore((state) => state.uiVariant);
  const setUiVariant = useStore((state) => state.setUiVariant);
  const hasPicks = getVisiblePicks({ language: i18n.resolvedLanguage ?? i18n.language }).length > 0;

  const handleLanguageChange = (langCode: string) => {
    i18n.changeLanguage(langCode);
  };

  return (
    <section className="w-full max-w-2xl mx-auto p-6 fade-in flex flex-col h-[85dvh]">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl serif text-text">{t('settings.title')}</h1>
        <nav aria-label={t('aria.backNavigation')}>
          <button
            onClick={() => navigate(-1)}
            className="text-soft hover:text-accent transition-colors flex items-center gap-2 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="underline underline-offset-4">{t('settings.back')}</span>
          </button>
        </nav>
      </header>

      <div className="space-y-6">
        <div className="bg-surface/30 p-6 rounded-3xl border border-surface space-y-4">
          <section>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-accent/15 text-accent flex items-center justify-center border border-accent/30">
                <FileSpreadsheet className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-semibold tracking-tight text-text">
                {t('settings.csv.title')}
              </h2>
            </div>
          </section>
          <section>
            <CsvImport />
          </section>
          <section>
            <CsvExport />
          </section>
        </div>

        <div className="bg-surface/30 p-6 rounded-3xl border border-surface">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-accent/15 text-accent flex items-center justify-center border border-accent/30">
                <Languages className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-semibold tracking-tight text-text">
                {t('settings.language.title')}
              </h2>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  aria-pressed={i18n.resolvedLanguage === lang.code}
                  className={`px-1 py-3 sm:p-4 rounded-xl border transition-all text-center sm:text-left ${i18n.resolvedLanguage === lang.code
                    ? 'bg-accent text-warm border-accent shadow-md'
                    : 'bg-surface hover:bg-surface/80 border-transparent text-text hover:shadow-sm'
                    }`}
                >
                  <div className="font-bold text-sm sm:text-base">{lang.label}</div>
                  {i18n.resolvedLanguage === lang.code && (
                    <div className="hidden sm:block text-xs mt-1">{t('settings.language.current')}</div>
                  )}
                </button>
              ))}
            </div>
          </section>
        </div>
        <div className="bg-surface/30 p-6 rounded-3xl border border-surface">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-accent/15 text-accent flex items-center justify-center border border-accent/30">
                <Palette className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-semibold tracking-tight text-text">
                {t('settings.appearance.title')}
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {UI_VARIANTS.map((variant) => (
                <button
                  key={variant}
                  onClick={() => setUiVariant(variant)}
                  aria-pressed={uiVariant === variant}
                  className={`px-1 py-3 sm:p-4 rounded-xl border transition-all text-center font-bold text-sm sm:text-base ${uiVariant === variant
                    ? 'bg-accent text-warm border-accent shadow-md'
                    : 'bg-surface hover:bg-surface/80 border-transparent text-text hover:shadow-sm'
                    }`}
                >
                  {t(`settings.appearance.${variant}`)}
                </button>
              ))}
            </div>
          </section>
        </div>

        {hasPicks && (
          <Link
            to={APP_ROUTES.PICKS}
            className="bg-surface/30 p-6 rounded-3xl border border-surface flex items-center gap-3 hover:bg-surface/50 transition-colors group"
          >
            <div className="w-9 h-9 rounded-xl bg-accent/15 text-accent flex items-center justify-center border border-accent/30">
              <Gift className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-lg sm:text-xl font-semibold tracking-tight text-text">{t('settings.picks.title')}</div>
              <div className="text-sm text-soft">{t('settings.picks.description')}</div>
            </div>
            <ChevronRight className="w-5 h-5 text-soft group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        )}

        <p className="text-center">
          <Link
            to={APP_ROUTES.PRIVACY}
            className="text-sm text-soft hover:text-accent underline underline-offset-4 transition-colors"
          >
            {t('settings.privacyLink')}
          </Link>
        </p>
      </div>
    </section>
  );
};

export default SettingsPage;
