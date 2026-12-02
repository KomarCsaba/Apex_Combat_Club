import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { SeoHead } from '../components/ui/SeoHead';
import { MembershipComparison } from '../features/memberships/MembershipComparison';
import { useLocale } from '../hooks/useLocale';

export function MembershipsPage() {
  const { locale, t, localizedPath } = useLocale();

  return (
    <>
      <SeoHead
        title={t('memberships.pageTitle')}
        description={t('memberships.pageSubtitle')}
        locale={locale}
      />

      <section className="bg-[#0B0D0C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="flex flex-col gap-6 border-b border-[#303630] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                APEX // {t('common.demoBadge')}
              </span>
              <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight">
                {t('memberships.pageTitle')}
              </h1>
              <p className="max-w-2xl text-sm sm:text-base text-[#929991]">
                {t('memberships.pageSubtitle')}
              </p>
            </div>

            <div className="border border-[#C6F432]/40 bg-[#171A18] p-5 max-w-sm space-y-3">
              <h2 className="font-display text-2xl font-extrabold uppercase">
                {t('memberships.finderPromptTitle')}
              </h2>
              <p className="text-xs text-[#929991]">{t('memberships.finderPromptBody')}</p>
              <Link
                to={localizedPath('membership-finder')}
                className="inline-flex items-center gap-1.5 bg-[#C6F432] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#101210] clip-chamfer"
              >
                <span>{t('nav.membershipFinder')}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <MembershipComparison />
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
