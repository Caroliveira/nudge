import React from 'react';
import { Link } from 'react-router-dom';
import { t, tList } from '@/text';
import { GUIDES, type Guide, type GuideQuestion } from '../guides';
import { playStoreGuideUrl } from '../constants';
import PageHeader from '../components/PageHeader';
import PlayStoreLink from '../components/PlayStoreLink';
import SiteFooter from '../components/SiteFooter';

/** The answer in a few lines on top (what search and AI assistants quote), the steps, the questions, the button. */
const GuidePage: React.FC<{ guide: Guide }> = ({ guide }) => {
  const key = `guides.${guide.id}`;
  const steps = tList<string[]>(`${key}.steps`);
  const questions = tList<GuideQuestion[]>(`${key}.faq`);
  const others = GUIDES.filter((other) => other.id !== guide.id);

  return (
    <article className="w-full max-w-2xl mx-auto pt-4">
      <PageHeader title={t(`${key}.title`)} />

      <p className="bg-white rounded-2xl shadow-sm p-5 text-text font-medium leading-relaxed mb-8">
        {t(`${key}.answer`)}
      </p>

      <section className="mb-8">
        <h2 className="text-lg font-semibold tracking-tight text-text mb-3">
          {t('guides.stepsTitle')}
        </h2>
        <ol className="list-decimal pl-6 flex flex-col gap-2.5 text-[15px] text-text/80 leading-relaxed marker:text-soft">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="mb-9">
        <h2 className="text-lg font-semibold tracking-tight text-text mb-3">
          {t('guides.faqTitle')}
        </h2>
        <div className="flex flex-col gap-5">
          {questions.map(({ question, answer }) => (
            <div key={question}>
              <h3 className="text-[15px] font-semibold text-text mb-1">{question}</h3>
              <p className="text-[15px] text-text/80 leading-relaxed">{answer}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-col items-start gap-3 mb-10">
        <PlayStoreLink href={playStoreGuideUrl(guide.id)}>{t('guides.download')}</PlayStoreLink>
        <p className="text-sm text-soft">{t('guides.free')}</p>
      </div>

      <nav aria-labelledby="related-guides">
        <h2 id="related-guides" className="text-lg font-semibold tracking-tight text-text mb-2">
          {t('guides.related')}
        </h2>
        <ul className="flex flex-col gap-1.5">
          {others.map((other) => (
            <li key={other.id}>
              <Link
                to={other.path}
                className="text-[15px] text-accent underline underline-offset-4 py-1 inline-block"
              >
                {t(`guides.${other.id}.title`)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <SiteFooter />
    </article>
  );
};

export default GuidePage;
