import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS } from '../content';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';
import type { FAQCategory } from '../types';

const FAQ_CATEGORIES: FAQCategory[] = [
  'first-session',
  'equipment',
  'disciplines',
  'schedule',
  'memberships',
  'personal-training',
  'competition',
];

export function FaqPage() {
  const { locale, t } = useLocale();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FAQCategory | 'all'>('all');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.question[locale].toLowerCase().includes(q) ||
        item.answer[locale].toLowerCase().includes(q)
      );
    });
  }, [query, category, locale]);

  return (
    <>
      <SeoHead title={t('faq.pageTitle')} description={t('faq.pageSubtitle')} locale={locale} />

      <section className="bg-[#0B0D0C] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="border-b border-[#303630] pb-6 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
              APEX // KNOWLEDGE BASE
            </span>
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight">
              {t('faq.pageTitle')}
            </h1>
            <p className="text-sm sm:text-base text-[#929991]">{t('faq.pageSubtitle')}</p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#929991]"
                aria-hidden="true"
              />
              <label htmlFor="faq-search" className="sr-only">
                {t('faq.searchPlaceholder')}
              </label>
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('faq.searchPlaceholder')}
                className="w-full border border-[#303630] bg-[#171A18] py-3 pl-10 pr-4 text-sm text-[#F5F7F2] placeholder:text-[#929991]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCategory('all')}
                aria-pressed={category === 'all'}
                className={`border px-3 py-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                  category === 'all'
                    ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                    : 'border-[#303630] bg-[#171A18] text-[#F5F7F2]'
                }`}
              >
                {t('faq.allCategories')}
              </button>
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={category === cat}
                  className={`border px-3 py-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                    category === cat
                      ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                      : 'border-[#303630] bg-[#171A18] text-[#F5F7F2]'
                  }`}
                >
                  {t(`faq.categories.${cat}`)}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="border border-[#303630] bg-[#171A18] p-8 text-center text-sm text-[#929991]">
              {t('common.noResults')}
            </div>
          ) : (
            <div className="divide-y divide-[#303630] border border-[#303630] bg-[#171A18]">
              {filtered.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold text-sm sm:text-base hover:text-[#C6F432] cursor-pointer"
                      >
                        <span>{item.question[locale]}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#C6F432] transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="border-t border-[#303630]/60 bg-[#0B0D0C] px-5 py-4 text-sm leading-relaxed text-[#929991]"
                      >
                        {item.answer[locale]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
