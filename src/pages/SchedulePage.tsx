import { SeoHead } from '../components/ui/SeoHead';
import { ScheduleWorkspace } from '../features/schedule/ScheduleWorkspace';
import { useLocale } from '../hooks/useLocale';

export function SchedulePage() {
  const { locale, t } = useLocale();

  return (
    <>
      <SeoHead
        title={t('schedule.pageTitle')}
        description={t('schedule.pageSubtitle')}
        locale={locale}
      />
      <section className="bg-[#0B0D0C] py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="border-b border-[#303630] pb-6 space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
              {t('common.budapestTimeNote')}
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight">
              {t('schedule.pageTitle')}
            </h1>
            <p className="max-w-3xl text-sm sm:text-base text-[#929991]">
              {t('schedule.pageSubtitle')}
            </p>
          </div>

          <ScheduleWorkspace />
        </div>
      </section>
    </>
  );
}
