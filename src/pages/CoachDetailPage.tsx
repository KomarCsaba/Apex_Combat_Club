import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Check, Clock, Globe, MapPin } from 'lucide-react';
import {
  getClassesForCoach,
  getCoachBySlug,
  getDisciplineById,
  getRoomById,
} from '../content';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { LevelBadge } from '../components/ui/LevelBadge';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';
import { DAYS_ORDER, parseTimeToMinutes } from '../lib/scheduleEngine';
import { NotFoundPage } from './NotFoundPage';

export function CoachDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t, localizedPath } = useLocale();

  const coach = slug ? getCoachBySlug(slug) : undefined;
  if (!coach) {
    return <NotFoundPage />;
  }

  const weeklyClasses = [...getClassesForCoach(coach.id)].sort(
    (a, b) =>
      DAYS_ORDER.indexOf(a.dayOfWeek) - DAYS_ORDER.indexOf(b.dayOfWeek) ||
      parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime)
  );

  return (
    <>
      <SeoHead
        title={`${coach.name} — ${coach.role[locale]}`}
        description={coach.shortBio[locale]}
        locale={locale}
      />

      <section className="bg-[#0B0D0C] py-12 sm:py-18">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-14">
          {/* Profil fejléc */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] overflow-hidden border border-[#303630] bg-[#171A18] clip-chamfer-lg">
                <ResponsiveImage
                  imageId={coach.imageId}
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                  {coach.role[locale]}
                </span>
                <h1 className="mt-2 font-display text-5xl sm:text-7xl font-extrabold uppercase leading-[0.9]">
                  {coach.name}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#F5F7F2]/85">
                  {coach.shortBio[locale]}
                </p>
              </div>

              <div className="border-l-2 border-[#C6F432] bg-[#171A18] p-5 space-y-1.5">
                <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#C6F432]">
                  {t('coaches.philosophyTitle')}
                </h2>
                <p className="text-sm leading-relaxed text-[#F5F7F2]">
                  “{coach.philosophy[locale]}”
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="border border-[#303630] bg-[#171A18] p-5 space-y-3">
                  <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#C6F432]">
                    {t('coaches.competenciesTitle')}
                  </h2>
                  <ul className="space-y-2 text-xs">
                    {coach.competencies[locale].map((comp) => (
                      <li key={comp} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6F432]"
                          aria-hidden="true"
                        />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-[#303630] bg-[#171A18] p-5 space-y-4">
                  <div>
                    <h2 className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#929991]">
                      <Globe className="h-3.5 w-3.5 text-[#C6F432]" aria-hidden="true" />
                      <span>{t('coaches.languagesTitle')}</span>
                    </h2>
                    <p className="text-sm font-semibold">
                      {coach.languages.map((l) => t(`languages.${l}`)).join(', ')}
                    </p>
                  </div>

                  <div>
                    <h2 className="mb-2 text-xs font-extrabold uppercase tracking-widest text-[#929991]">
                      {t('coaches.levelsTitle')}
                    </h2>
                    <div className="flex flex-wrap gap-1.5">
                      {coach.levelsTaught.map((lvl) => (
                        <LevelBadge key={lvl} level={lvl} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Személyi edzés + Sportágak */}
              <div className="border border-[#303630] bg-[#171A18] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#C6F432]">
                    {t('coaches.ptSectionTitle')}
                  </h2>
                  {coach.offersPersonalTraining && (
                    <Link
                      to={localizedPath('personal-training')}
                      className="text-xs font-bold uppercase text-[#C6F432] underline"
                    >
                      {t('nav.personalTraining')}
                    </Link>
                  )}
                </div>
                <p className="text-xs text-[#929991]">{coach.ptFocus[locale]}</p>
              </div>

              <div className="space-y-2">
                <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#929991]">
                  {t('coaches.relatedDisciplinesTitle')}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {coach.disciplineIds.map((did) => {
                    const d = getDisciplineById(did);
                    if (!d) return null;
                    return (
                      <Link
                        key={did}
                        to={localizedPath(`disciplines/${d.slug}`)}
                        className="border border-[#303630] bg-[#171A18] px-3.5 py-2 text-xs font-bold uppercase hover:border-[#C6F432] hover:text-[#C6F432]"
                      >
                        {d.name[locale]}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={localizedPath('trial')}
                  className="inline-flex items-center gap-2 bg-[#C6F432] px-6 py-3.5 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer hover:bg-[#d8ff5c]"
                >
                  <span>{t('common.bookTrial')}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`${localizedPath('schedule')}?coach=${coach.id}`}
                  className="border border-[#303630] bg-[#171A18] px-5 py-3.5 text-xs font-extrabold uppercase tracking-widest hover:border-[#C6F432]"
                >
                  {t('common.viewSchedule')}
                </Link>
              </div>
            </div>
          </div>

          {/* Automatikus heti órarend a központi adatforrásból */}
          <section className="space-y-4 border-t border-[#303630] pt-10">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
              {t('coaches.weeklyScheduleTitle')} ({weeklyClasses.length})
            </h2>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {weeklyClasses.map((cls) => (
                <div
                  key={cls.id}
                  className="border border-[#303630] bg-[#171A18] p-4 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between font-bold text-[#C6F432]">
                    <span>{t(`days.${cls.dayOfWeek}`)}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {cls.startTime}–{cls.endTime}
                    </span>
                  </div>
                  <p className="font-display text-2xl font-extrabold uppercase text-[#F5F7F2]">
                    {cls.title[locale]}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="inline-flex items-center gap-1 text-[#929991]">
                      <MapPin className="h-3.5 w-3.5 text-[#C6F432]" aria-hidden="true" />
                      {getRoomById(cls.roomId)?.name[locale]}
                    </span>
                    <LevelBadge level={cls.level} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <p className="text-xs text-[#929991]">{t('coaches.fictionalDisclaimer')}</p>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
