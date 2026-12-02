import { SeoHead } from '../components/ui/SeoHead';
import { TrialBookingWizard } from '../features/trial/TrialBookingWizard';
import { useLocale } from '../hooks/useLocale';

export function TrialPage() {
  const { locale, t } = useLocale();

  return (
    <>
      <SeoHead
        title={t('trial.pageTitle')}
        description={t('trial.pageSubtitle')}
        locale={locale}
      />
      <section className="bg-[#0B0D0C] py-12 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="border-b border-[#303630] pb-6 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
              APEX // {t('common.demoBadge')}
            </span>
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight">
              {t('trial.pageTitle')}
            </h1>
            <p className="text-sm sm:text-base text-[#929991]">{t('trial.pageSubtitle')}</p>
          </div>

          <TrialBookingWizard />
        </div>
      </section>
    </>
  );
}
