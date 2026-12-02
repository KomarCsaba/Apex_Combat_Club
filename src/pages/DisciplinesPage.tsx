import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DISCIPLINES } from '../content';
import { DiagonalFrame } from '../components/animations/AthleticMotion';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { LevelBadge } from '../components/ui/LevelBadge';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';
import type { DisciplineCategory } from '../types';

export function DisciplinesPage() {
  const { locale, t, localizedPath } = useLocale();
  const [category, setCategory] = useState<DisciplineCategory | 'all'>('all');

  const filtered =
    category === 'all'
      ? DISCIPLINES
      : DISCIPLINES.filter((d) => d.category === category);

  const tabs: Array<{ id: DisciplineCategory | 'all'; label: string }> = [
    { id: 'all', label: t('disciplines.filterAll') },
    { id: 'striking', label: t('disciplines.filterStriking') },
    { id: 'grappling', label: t('disciplines.filterGrappling') },
    { id: 'mixed', label: t('disciplines.filterMixed') },
    { id: 'conditioning', label: t('disciplines.filterConditioning') },
  ];

  return (
    <>
      <SeoHead
        title={t('disciplines.pageTitle')}
        description={t('disciplines.pageSubtitle')}
        locale={locale}
      />

      <section className="bg-[#0B0D0C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="border-b border-[#303630] pb-8 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
              APEX // 09 PROGRAMS
            </span>
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight">
              {t('disciplines.pageTitle')}
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-[#929991]">
              {t('disciplines.pageSubtitle')}
            </p>

            <div className="flex flex-wrap gap-2 pt-3">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  aria-pressed={category === tab.id}
                  className={`border px-4 py-2 text-xs font-extrabold uppercase tracking-wider cursor-pointer ${
                    category === tab.id
                      ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                      : 'border-[#303630] bg-[#171A18] text-[#F5F7F2] hover:border-[#C6F432]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d) => (
              <article
                key={d.id}
                className="flex flex-col justify-between border border-[#303630] bg-[#171A18] transition-colors hover:border-[#C6F432]"
              >
                <div>
                  <Link to={localizedPath(`disciplines/${d.slug}`)} className="block">
                    <DiagonalFrame className="aspect-[4/3]">
                      <ResponsiveImage
                        imageId={d.imageId}
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </DiagonalFrame>
                  </Link>
                  <div className="p-6 space-y-3">
                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6F432]">
                      {d.code}
                    </span>
                    <h2 className="font-display text-4xl font-extrabold uppercase">
                      <Link
                        to={localizedPath(`disciplines/${d.slug}`)}
                        className="hover:text-[#C6F432] transition-colors"
                      >
                        {d.name[locale]}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#929991] leading-relaxed">{d.summary[locale]}</p>
                  </div>
                </div>

                <div className="border-t border-[#303630] p-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {d.levelsAvailable.map((lvl) => (
                      <LevelBadge key={lvl} level={lvl} />
                    ))}
                  </div>
                  <Link
                    to={localizedPath(`disciplines/${d.slug}`)}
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

      <ClosingCtaBand />
    </>
  );
}
