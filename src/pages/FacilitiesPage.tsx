import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { SeoHead } from '../components/ui/SeoHead';
import { FacilityExplorer } from '../features/facilities/FacilityExplorer';
import { useLocale } from '../hooks/useLocale';

export function FacilitiesPage() {
  const { locale, t } = useLocale();

  return (
    <>
      <SeoHead
        title={t('facilities.pageTitle')}
        description={t('facilities.pageSubtitle')}
        locale={locale}
      />
      <section className="bg-[#0B0D0C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="border-b border-[#303630] pb-8 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
              APEX // 4 ZONES · 860+ SQM CONCEPT
            </span>
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight">
              {t('facilities.pageTitle')}
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-[#929991]">
              {t('facilities.pageSubtitle')}
            </p>
          </div>

          <FacilityExplorer />
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
