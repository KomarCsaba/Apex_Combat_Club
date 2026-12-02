import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLocale } from '../../hooks/useLocale';

// Határozott, nagy tipográfiájú, limezöld hátterű záró CTA szakasz.
export function ClosingCtaBand() {
  const { t, localizedPath } = useLocale();

  return (
    <section className="relative overflow-hidden bg-[#C6F432] text-[#101210] border-t border-[#303630]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rotate-12 border-[20px] border-[#101210]/10"
      />
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#101210]/70">
              APEX // {t('common.demoBadge')}
            </p>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase leading-[0.9] tracking-tight">
              {t('home.closingHeadline')}
            </h2>
          </div>
          <div className="lg:col-span-4 space-y-6">
            <p className="text-base font-medium leading-relaxed text-[#101210]/85">
              {t('home.closingBody')}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={localizedPath('trial')}
                className="inline-flex items-center gap-2 bg-[#101210] px-6 py-4 text-xs font-extrabold uppercase tracking-widest text-[#C6F432] clip-chamfer hover:bg-[#171A18] transition-colors"
              >
                <span>{t('home.closingCta')}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={localizedPath('schedule')}
                className="inline-flex items-center gap-2 border-2 border-[#101210] px-5 py-3.5 text-xs font-extrabold uppercase tracking-widest text-[#101210] hover:bg-[#101210] hover:text-[#F5F7F2] transition-colors"
              >
                <span>{t('common.viewSchedule')}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
