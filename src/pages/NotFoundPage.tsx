import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';

export function NotFoundPage() {
  const { locale, t, localizedPath } = useLocale();

  return (
    <>
      <SeoHead title="404" description={t('notFound.body')} locale={locale} />
      <section className="bg-[#0B0D0C] py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-4 text-center space-y-6">
          <p className="font-display text-8xl sm:text-[140px] font-extrabold leading-none text-[#C6F432]">
            {t('notFound.code')}
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase">
            {t('notFound.title')}
          </h1>
          <p className="text-sm sm:text-base text-[#929991]">{t('notFound.body')}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <Link
              to={localizedPath('')}
              className="inline-flex items-center gap-2 bg-[#C6F432] px-6 py-3.5 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer"
            >
              <span>{t('notFound.homeCta')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={localizedPath('schedule')}
              className="border border-[#303630] bg-[#171A18] px-6 py-3.5 text-xs font-extrabold uppercase tracking-widest hover:border-[#C6F432]"
            >
              {t('common.viewSchedule')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
