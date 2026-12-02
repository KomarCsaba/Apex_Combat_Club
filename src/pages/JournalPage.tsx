import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../content';
import { DiagonalFrame } from '../components/animations/AthleticMotion';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';
import { formatDateLocalized } from '../lib/formatters';
import type { ArticleCategory } from '../types';

export function JournalPage() {
  const { locale, t, localizedPath } = useLocale();
  const [category, setCategory] = useState<ArticleCategory | 'all'>('all');

  const categories: Array<{ id: ArticleCategory | 'all'; label: string }> = [
    { id: 'all', label: t('journal.allCategories') },
    { id: 'onboarding', label: locale === 'hu' ? 'Kezdőknek' : 'Onboarding' },
    { id: 'disciplines', label: t('nav.disciplines') },
    { id: 'training-science', label: locale === 'hu' ? 'Edzéselmélet' : 'Training Science' },
    { id: 'culture', label: locale === 'hu' ? 'Klubkultúra' : 'Culture' },
  ];

  const filtered =
    category === 'all'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === category);

  return (
    <>
      <SeoHead
        title={t('journal.pageTitle')}
        description={t('journal.pageSubtitle')}
        locale={locale}
      />

      <section className="bg-[#0B0D0C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="border-b border-[#303630] pb-8 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
              APEX // EDITORIAL JOURNAL
            </span>
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight">
              {t('journal.pageTitle')}
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-[#929991]">
              {t('journal.pageSubtitle')}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={category === cat.id}
                  className={`border px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider cursor-pointer ${
                    category === cat.id
                      ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                      : 'border-[#303630] bg-[#171A18] text-[#F5F7F2] hover:border-[#C6F432]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between border border-[#303630] bg-[#171A18] transition-colors hover:border-[#C6F432]"
              >
                <div>
                  <Link to={localizedPath(`journal/${article.slug}`)} className="block">
                    <DiagonalFrame className="aspect-video">
                      <ResponsiveImage
                        imageId={article.imageId}
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </DiagonalFrame>
                  </Link>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase text-[#C6F432]">
                      <span>{formatDateLocalized(article.publishedAt, locale)}</span>
                      <span className="inline-flex items-center gap-1 text-[#929991]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('journal.readingTime', { minutes: article.readingMinutes })}
                      </span>
                    </div>
                    <h2 className="font-display text-3xl font-extrabold uppercase leading-tight">
                      <Link
                        to={localizedPath(`journal/${article.slug}`)}
                        className="hover:text-[#C6F432]"
                      >
                        {article.title[locale]}
                      </Link>
                    </h2>
                    <p className="text-xs leading-relaxed text-[#929991]">
                      {article.excerpt[locale]}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#303630] p-6">
                  <Link
                    to={localizedPath(`journal/${article.slug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#C6F432] hover:underline"
                  >
                    <span>{t('common.learnMore')}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
