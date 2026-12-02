import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { SeoHead } from '../components/ui/SeoHead';
import { CoachExplorer } from '../features/coaches/CoachExplorer';
import { useLocale } from '../hooks/useLocale';

export function CoachesPage() {
  const { locale, t } = useLocale();

  return (
    <>
      <SeoHead
        title={t('coaches.pageTitle')}
        description={t('coaches.pageSubtitle')}
        locale={locale}
      />

      <section className="bg-[#0B0D0C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="border-b border-[#303630] pb-8 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
              APEX // 08 COACHES
            </span>
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight">
              {t('coaches.pageTitle')}
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-[#929991]">
              {t('coaches.pageSubtitle')}
            </p>
            <p className="text-xs text-[#929991]/85 border-l-2 border-[#C6F432] pl-3">
              {t('coaches.fictionalDisclaimer')}
            </p>
          </div>

          <CoachExplorer />
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
