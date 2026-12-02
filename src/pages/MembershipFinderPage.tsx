import { SeoHead } from '../components/ui/SeoHead';
import { MembershipFinderWizard } from '../features/membership-finder/MembershipFinderWizard';
import { useLocale } from '../hooks/useLocale';

export function MembershipFinderPage() {
  const { locale, t } = useLocale();

  return (
    <>
      <SeoHead
        title={t('finder.pageTitle')}
        description={t('finder.pageSubtitle')}
        locale={locale}
      />
      <section className="bg-[#0B0D0C] py-12 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="border-b border-[#303630] pb-6 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
              APEX // DETERMINISTIC FINDER
            </span>
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight">
              {t('finder.pageTitle')}
            </h1>
            <p className="text-sm sm:text-base text-[#929991]">{t('finder.pageSubtitle')}</p>
          </div>

          <MembershipFinderWizard />
        </div>
      </section>
    </>
  );
}
