import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Check, ShieldAlert } from 'lucide-react';
import {
  FAQ_ITEMS,
  RECURRING_CLASSES,
  SCHEDULE_EXCEPTIONS,
  getCoachById,
  getCoachesForDiscipline,
  getDisciplineBySlug,
  getMembershipsForDiscipline,
  getRoomById,
} from '../content';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { LevelBadge } from '../components/ui/LevelBadge';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';
import { useNowBudapest } from '../hooks/useNowBudapest';
import { formatDateLocalized, formatPriceHuf } from '../lib/formatters';
import { generateUpcomingOccurrences } from '../lib/scheduleEngine';
import { NotFoundPage } from './NotFoundPage';

export function DisciplineDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t, localizedPath } = useLocale();
  const now = useNowBudapest();

  const discipline = slug ? getDisciplineBySlug(slug) : undefined;
  if (!discipline) {
    return <NotFoundPage />;
  }

  const coaches = getCoachesForDiscipline(discipline.id);
  const memberships = getMembershipsForDiscipline(discipline.id);
  const upcoming = generateUpcomingOccurrences(
    now,
    10,
    RECURRING_CLASSES,
    SCHEDULE_EXCEPTIONS
  )
    .filter((occ) => occ.disciplineId === discipline.id && occ.status !== 'cancelled')
    .slice(0, 6);

  const relatedFaqs = FAQ_ITEMS.filter(
    (f) => f.category === 'disciplines' || f.category === 'equipment'
  ).slice(0, 4);

  return (
    <>
      <SeoHead
        title={discipline.name[locale]}
        description={discipline.summary[locale]}
        locale={locale}
      />

      <section className="bg-[#0B0D0C] py-12 sm:py-18">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-14">
          {/* Hero */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                {discipline.code} // {t('nav.disciplines')}
              </span>
              <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase leading-[0.9]">
                {discipline.name[locale]}
              </h1>
              <p className="text-lg font-medium text-[#C6F432]">{discipline.tagline[locale]}</p>
              <p className="text-sm sm:text-base leading-relaxed text-[#929991]">
                {discipline.summary[locale]}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {discipline.levelsAvailable.map((lvl) => (
                  <LevelBadge key={lvl} level={lvl} />
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <Link
                  to={`${localizedPath('trial')}?discipline=${discipline.id}`}
                  className="inline-flex items-center gap-2 bg-[#C6F432] px-6 py-3.5 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer hover:bg-[#d8ff5c]"
                >
                  <span>{t('common.bookTrial')}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`${localizedPath('schedule')}?discipline=${discipline.id}`}
                  className="border border-[#303630] bg-[#171A18] px-5 py-3.5 text-xs font-extrabold uppercase tracking-widest hover:border-[#C6F432]"
                >
                  {t('common.viewSchedule')}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#303630] clip-chamfer-lg">
                <ResponsiveImage
                  imageId={discipline.imageId}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          {/* Célok + Edzésfelépítés */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 border border-[#303630] bg-[#171A18] p-6 space-y-4">
              <h2 className="font-display text-3xl font-extrabold uppercase">
                {t('disciplines.goalsTitle')}
              </h2>
              <ul className="space-y-3 text-sm">
                {discipline.goals[locale].map((g) => (
                  <li key={g} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#C6F432]" aria-hidden="true" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 border border-[#303630] bg-[#171A18] p-6 space-y-4">
              <h2 className="font-display text-3xl font-extrabold uppercase">
                {t('disciplines.structureTitle')}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {discipline.typicalStructure.map((blk, i) => (
                  <div key={blk.phase[locale]} className="border border-[#303630] bg-[#0B0D0C] p-4">
                    <div className="flex items-center justify-between text-xs font-bold text-[#C6F432]">
                      <span>0{i + 1}</span>
                      <span>
                        {blk.durationMinutes} {t('common.minutes')}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-extrabold uppercase">
                      {blk.phase[locale]}
                    </h3>
                    <p className="mt-1 text-xs text-[#929991]">{blk.detail[locale]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Kezdő vs Haladó + Felszerelés */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 border border-[#303630] bg-[#171A18] p-6 space-y-4">
              <h2 className="font-display text-3xl font-extrabold uppercase">
                {t('disciplines.levelsTitle')}
              </h2>
              <div className="space-y-3 text-sm">
                <div className="border-l-2 border-[#C6F432] bg-[#0B0D0C] p-4">
                  <p className="text-xs font-bold uppercase text-[#C6F432]">
                    {t('levels.beginner')}
                  </p>
                  <p className="mt-1 text-[#F5F7F2]/85">{discipline.beginnerGuidance[locale]}</p>
                </div>
                <div className="border-l-2 border-[#929991] bg-[#0B0D0C] p-4">
                  <p className="text-xs font-bold uppercase text-[#929991]">
                    {t('levels.advanced')}
                  </p>
                  <p className="mt-1 text-[#F5F7F2]/85">{discipline.advancedGuidance[locale]}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 border border-[#303630] bg-[#171A18] p-6 space-y-4">
              <h2 className="font-display text-3xl font-extrabold uppercase">
                {t('disciplines.equipmentTitle')}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 text-xs">
                <div>
                  <h3 className="mb-2 font-bold uppercase tracking-wider text-[#C6F432]">
                    {t('disciplines.requiredLabel')}
                  </h3>
                  <ul className="space-y-1.5">
                    {discipline.requiredEquipment[locale].map((eq) => (
                      <li key={eq}>• {eq}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-2 font-bold uppercase tracking-wider text-[#929991]">
                    {t('disciplines.optionalLabel')}
                  </h3>
                  <ul className="space-y-1.5 text-[#929991]">
                    {discipline.optionalEquipment[locale].map((eq) => (
                      <li key={eq}>• {eq}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex items-start gap-2 border border-[#303630] bg-[#0B0D0C] p-3 text-xs text-[#929991]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F432]" aria-hidden="true" />
                <span>{t('disciplines.safetyNote')}</span>
              </div>
            </div>
          </div>

          {/* Edzők + Közelgő órák */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-3xl font-extrabold uppercase">
                {t('disciplines.coachesTitle')}
              </h2>
              <div className="space-y-3">
                {coaches.map((c) => (
                  <Link
                    key={c.id}
                    to={localizedPath(`coaches/${c.slug}`)}
                    className="flex items-center gap-4 border border-[#303630] bg-[#171A18] p-3 hover:border-[#C6F432]"
                  >
                    <div className="h-16 w-14 shrink-0 overflow-hidden">
                      <ResponsiveImage imageId={c.imageId} sizes="80px" />
                    </div>
                    <div>
                      <p className="font-display text-2xl font-extrabold uppercase">{c.name}</p>
                      <p className="text-xs text-[#929991]">{c.role[locale]}</p>
                    </div>
                  </Link>
                ))}
              </div>

              <h2 className="pt-4 font-display text-3xl font-extrabold uppercase">
                {t('disciplines.membershipsTitle')}
              </h2>
              <div className="flex flex-wrap gap-2">
                {memberships.map((m) => (
                  <Link
                    key={m.id}
                    to={localizedPath('memberships')}
                    className="border border-[#303630] bg-[#171A18] px-3 py-2 text-xs font-bold hover:border-[#C6F432]"
                  >
                    {m.name[locale]} · {formatPriceHuf(m.priceHuf, locale)}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-3xl font-extrabold uppercase">
                {t('disciplines.upcomingTitle')}
              </h2>
              <ul className="divide-y divide-[#303630] border border-[#303630] bg-[#171A18]">
                {upcoming.map((occ) => (
                  <li
                    key={occ.occurrenceId}
                    className="flex flex-wrap items-center justify-between gap-3 p-4 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#C6F432]">
                        {formatDateLocalized(occ.date, locale)} · {occ.startTime}–{occ.endTime}
                      </p>
                      <p className="font-display text-xl font-extrabold uppercase text-[#F5F7F2]">
                        {occ.title[locale]}
                      </p>
                      <p className="text-[#929991]">
                        {getCoachById(occ.coachId)?.name} · {getRoomById(occ.roomId)?.name[locale]}
                      </p>
                    </div>
                    {occ.trialEligible && (
                      <Link
                        to={`${localizedPath('trial')}?occurrence=${encodeURIComponent(
                          occ.occurrenceId
                        )}&discipline=${discipline.id}`}
                        className="bg-[#C6F432] px-3.5 py-2 text-[11px] font-extrabold uppercase text-[#101210]"
                      >
                        {t('common.trialCta')}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <h2 className="pt-4 font-display text-3xl font-extrabold uppercase">
                {t('disciplines.faqTitle')}
              </h2>
              <div className="space-y-2">
                {relatedFaqs.map((faq) => (
                  <details
                    key={faq.id}
                    className="border border-[#303630] bg-[#171A18] p-4 text-xs"
                  >
                    <summary className="cursor-pointer font-bold text-[#F5F7F2]">
                      {faq.question[locale]}
                    </summary>
                    <p className="mt-2 leading-relaxed text-[#929991]">{faq.answer[locale]}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
