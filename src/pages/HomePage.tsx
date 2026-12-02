import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, MapPin, ShieldCheck, User } from 'lucide-react';
import {
  COACHES,
  DISCIPLINES,
  MEMBERSHIPS,
  RECURRING_CLASSES,
  SCHEDULE_EXCEPTIONS,
  getCoachById,
  getDisciplineById,
  getRoomById,
} from '../content';
import {
  DiagonalFrame,
  DisciplineTicker,
  KineticReveal,
} from '../components/animations/AthleticMotion';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { LevelBadge } from '../components/ui/LevelBadge';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';
import { useNowBudapest } from '../hooks/useNowBudapest';
import { formatPriceHuf } from '../lib/formatters';
import {
  generateWeekOccurrences,
  getWeekStartBudapest,
  splitTodayOccurrences,
} from '../lib/scheduleEngine';

export function HomePage() {
  const { locale, t, localizedPath } = useLocale();
  const now = useNowBudapest();

  const weekStart = getWeekStartBudapest(now, 0);
  const weekOccurrences = generateWeekOccurrences(
    weekStart,
    RECURRING_CLASSES,
    SCHEDULE_EXCEPTIONS
  );
  const { completed, upcoming, nextClass } = splitTodayOccurrences(now, weekOccurrences);

  const marqueeItems = t('home.marqueeItems', { returnObjects: true }) as string[];
  const pillars = t('home.communityPillars', { returnObjects: true }) as Array<{
    title: string;
    text: string;
  }>;

  const featuredCoaches = COACHES.slice(0, 5);
  const featuredMemberships = [
    MEMBERSHIPS.find((m) => m.id === 'starter')!,
    MEMBERSHIPS.find((m) => m.id === 'striking')!,
    MEMBERSHIPS.find((m) => m.id === 'unlimited')!,
  ];

  return (
    <>
      <SeoHead
        title={locale === 'hu' ? 'A fegyelem formál — Budapest' : 'Built Through Discipline — Budapest'}
        description={t('home.heroSubtitle')}
        locale={locale}
      />

      {/* ASZIMMETRIKUS SPORTKAMPÁNY HERO */}
      <section className="relative overflow-hidden bg-[#0B0D0C] bg-mat-texture pt-8 pb-16 sm:pt-12 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 border border-[#303630] bg-[#171A18] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6F432]">
                <span className="h-2 w-2 bg-[#C6F432]" aria-hidden="true" />
                <span>{t('home.heroEyebrow')}</span>
              </div>

              <h1 className="font-display text-6xl sm:text-8xl xl:text-[108px] font-extrabold uppercase leading-[0.88] tracking-tight text-[#F5F7F2]">
                {t('home.heroTitle')}
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#F5F7F2]/85">
                {t('home.heroSubtitle')}
              </p>

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#929991]">
                {t('home.heroTagline')}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={localizedPath('trial')}
                  className="inline-flex items-center gap-2 bg-[#C6F432] px-6 py-4 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer hover:bg-[#d8ff5c] transition-colors"
                >
                  <span>{t('common.trialCta')}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={localizedPath('schedule')}
                  className="inline-flex items-center gap-2 border border-[#303630] bg-[#171A18] px-6 py-4 text-xs font-extrabold uppercase tracking-widest text-[#F5F7F2] hover:border-[#C6F432] hover:text-[#C6F432] transition-colors"
                >
                  <span>{t('common.viewSchedule')}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative border border-[#303630] bg-[#171A18] p-2 clip-chamfer-lg">
                <div className="aspect-[4/3] lg:aspect-[4/5] overflow-hidden bg-[#0B0D0C]">
                  <ResponsiveImage
                    imageId="hero-athlete"
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
                {/* Átfedő sportgrafikai címke */}
                <div className="absolute -bottom-4 left-4 right-4 border border-[#303630] bg-[#171A18]/95 p-4 backdrop-blur-xs flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C6F432]">
                      {nextClass ? t('home.todayNextLabel') : t('common.demoBadge')}
                    </p>
                    <p className="font-display text-xl font-extrabold uppercase text-[#F5F7F2]">
                      {nextClass
                        ? `${nextClass.startTime} · ${nextClass.title[locale]}`
                        : t('common.subSlogan')}
                    </p>
                  </div>
                  <Link
                    to={localizedPath('schedule')}
                    aria-label={t('common.viewSchedule')}
                    className="shrink-0 bg-[#C6F432] p-2.5 text-[#101210] hover:bg-[#d8ff5c]"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOZGÓ SPORTÁGI FELIRATOK */}
      <DisciplineTicker items={marqueeItems} />

      {/* 01 // SPORTÁGAK BEMUTATÁSA — VILÁGOS KONTRASTSZAKASZ */}
      <section className="bg-[#F1F3EE] bg-light-grid text-[#101210] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-12">
          <KineticReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#101210]/15 pb-8">
            <div>
              <span className="inline-block bg-[#101210] px-2.5 py-1 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                {t('home.disciplinesNum')} // {t('nav.disciplines')}
              </span>
              <h2 className="mt-3 font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight">
                {t('home.disciplinesTitle')}
              </h2>
            </div>
            <div className="max-w-md space-y-3">
              <p className="text-sm leading-relaxed text-[#101210]/80">
                {t('home.disciplinesLead')}
              </p>
              <Link
                to={localizedPath('disciplines')}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#101210] underline underline-offset-4 hover:text-[#303630]"
              >
                <span>{t('home.disciplinesAllCta')}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </KineticReveal>

          {/* Aszimmetrikus mozaik — nem egyforma kártyarács */}
          <div className="grid gap-6 lg:grid-cols-12">
            {DISCIPLINES.slice(0, 2).map((d) => (
              <article
                key={d.id}
                className="lg:col-span-6 group border border-[#101210]/15 bg-white overflow-hidden"
              >
                <Link to={localizedPath(`disciplines/${d.slug}`)} className="block">
                  <DiagonalFrame className="aspect-[16/10] bg-[#101210]">
                    <ResponsiveImage
                      imageId={d.imageId}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </DiagonalFrame>
                </Link>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#101210]/60">
                      {d.code}
                    </span>
                    <span className="bg-[#C6F432] px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#101210]">
                      {d.levelsAvailable.map((l) => t(`levels.${l}`)).slice(0, 2).join(' · ')}
                    </span>
                  </div>
                  <h3 className="font-display text-4xl font-extrabold uppercase">
                    <Link
                      to={localizedPath(`disciplines/${d.slug}`)}
                      className="hover:underline"
                    >
                      {d.name[locale]}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#101210]/75 leading-relaxed">{d.tagline[locale]}</p>
                </div>
              </article>
            ))}

            {DISCIPLINES.slice(2, 5).map((d, idx) => (
              <article
                key={d.id}
                className={`lg:col-span-4 border border-[#101210]/15 bg-white overflow-hidden ${
                  idx === 1 ? 'lg:translate-y-4' : ''
                }`}
              >
                <Link to={localizedPath(`disciplines/${d.slug}`)} className="block">
                  <DiagonalFrame className="aspect-[4/3] bg-[#101210]">
                    <ResponsiveImage
                      imageId={d.imageId}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </DiagonalFrame>
                </Link>
                <div className="p-5 space-y-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#101210]/60">
                    {d.code}
                  </span>
                  <h3 className="font-display text-3xl font-extrabold uppercase">
                    <Link
                      to={localizedPath(`disciplines/${d.slug}`)}
                      className="hover:underline"
                    >
                      {d.name[locale]}
                    </Link>
                  </h3>
                  <p className="text-xs text-[#101210]/75 leading-relaxed">{d.tagline[locale]}</p>
                </div>
              </article>
            ))}

            {/* Maradék 4 sportág kompakt sáv */}
            <div className="lg:col-span-12 pt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DISCIPLINES.slice(5).map((d) => (
                <Link
                  key={d.id}
                  to={localizedPath(`disciplines/${d.slug}`)}
                  className="group flex items-center gap-4 border border-[#101210]/20 bg-white p-3.5 hover:border-[#101210] transition-colors"
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden bg-[#101210]">
                    <ResponsiveImage imageId={d.imageId} sizes="80px" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase text-[#101210]/55">
                      {d.code}
                    </span>
                    <span className="block font-display text-2xl font-extrabold uppercase truncate group-hover:underline">
                      {d.name[locale]}
                    </span>
                    <span className="block text-[11px] text-[#101210]/70 truncate">
                      {d.levelsAvailable.length} {locale === 'hu' ? 'szint' : 'levels'}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 // MAI EDZÉSEK — ÉLŐ BUDAPESTI IDŐ SZERINT */}
      <section className="bg-[#0B0D0C] text-[#F5F7F2] py-20 lg:py-24 border-y border-[#303630]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#303630] pb-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                {t('home.todayNum')} // EUROPE/BUDAPEST
              </span>
              <h2 className="mt-2 font-display text-5xl sm:text-6xl font-extrabold uppercase">
                {t('home.todayTitle')}
              </h2>
              <p className="mt-1 text-sm text-[#929991]">{t('home.todayLead')}</p>
            </div>
            <Link
              to={localizedPath('schedule')}
              className="inline-flex items-center gap-1.5 border border-[#C6F432] px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-[#C6F432] hover:bg-[#C6F432] hover:text-[#101210] transition-colors self-start"
            >
              <span>{t('common.viewSchedule')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Következő edzés kiemelése */}
            <div className="lg:col-span-5">
              {nextClass ? (
                <div
                  data-testid="home-next-class"
                  className="h-full border-2 border-[#C6F432] bg-[#171A18] p-6 sm:p-8 flex flex-col justify-between space-y-6 clip-chamfer-lg"
                >
                  <div className="space-y-4">
                    <span className="inline-block bg-[#C6F432] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#101210]">
                      {t('home.todayNextLabel')}
                    </span>
                    <div className="flex items-center gap-3 text-sm font-bold text-[#C6F432] tabular-nums">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {nextClass.startTime} – {nextClass.endTime} ({nextClass.durationMinutes}{' '}
                        {t('common.minutes')})
                      </span>
                    </div>
                    <h3 className="font-display text-4xl sm:text-5xl font-extrabold uppercase leading-none">
                      {nextClass.title[locale]}
                    </h3>
                    <p className="text-sm text-[#929991]">{nextClass.description[locale]}</p>
                    <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#F5F7F2]/85">
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3.5 w-3.5 text-[#C6F432]" aria-hidden="true" />
                        {getCoachById(nextClass.coachId)?.name}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#C6F432]" aria-hidden="true" />
                        {getRoomById(nextClass.roomId)?.name[locale]}
                      </span>
                      <LevelBadge level={nextClass.level} />
                    </div>
                  </div>

                  {nextClass.trialEligible && (
                    <Link
                      to={`${localizedPath('trial')}?occurrence=${encodeURIComponent(
                        nextClass.occurrenceId
                      )}&discipline=${encodeURIComponent(nextClass.disciplineId)}`}
                      className="inline-flex items-center justify-center gap-2 bg-[#C6F432] py-3.5 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer hover:bg-[#d8ff5c]"
                    >
                      <span>{t('common.bookTrial')}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              ) : (
                <div className="border border-[#303630] bg-[#171A18] p-8 space-y-4">
                  <p className="font-display text-3xl font-extrabold uppercase">
                    {t('home.todayEmpty')}
                  </p>
                  <Link
                    to={localizedPath('schedule')}
                    className="inline-flex items-center gap-2 bg-[#C6F432] px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-[#101210]"
                  >
                    <span>{t('common.viewSchedule')}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>

            {/* Hátralévő és már lezajlott mai edzések szétválasztva */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#C6F432]">
                  {t('home.todayUpcomingLabel')} ({upcoming.length})
                </h3>
                {upcoming.length === 0 ? (
                  <p className="border border-[#303630] bg-[#171A18] p-4 text-xs text-[#929991]">
                    {t('home.todayEmpty')}
                  </p>
                ) : (
                  <ul className="divide-y divide-[#303630] border border-[#303630] bg-[#171A18]">
                    {upcoming.map((occ) => (
                      <li
                        key={occ.occurrenceId}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-xs"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold tabular-nums text-[#C6F432]">
                              {occ.startTime}
                            </span>
                            <span className="text-[#929991]">
                              {getDisciplineById(occ.disciplineId)?.name[locale]} ·{' '}
                              {occ.durationMinutes} {t('common.minutes')}
                            </span>
                          </div>
                          <p className="font-display text-xl font-extrabold uppercase text-[#F5F7F2]">
                            {occ.title[locale]}
                          </p>
                          <p className="text-[#929991]">{getCoachById(occ.coachId)?.name}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <LevelBadge level={occ.level} />
                          {occ.trialEligible && occ.status !== 'cancelled' && (
                            <Link
                              to={`${localizedPath('trial')}?occurrence=${encodeURIComponent(
                                occ.occurrenceId
                              )}`}
                              className="border border-[#C6F432]/60 px-3 py-1.5 text-[10px] font-extrabold uppercase text-[#C6F432] hover:bg-[#C6F432] hover:text-[#101210]"
                            >
                              {t('common.trialCta')}
                            </Link>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {completed.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#929991]">
                    {t('home.todayCompletedLabel')} ({completed.length})
                  </h3>
                  <ul className="divide-y divide-[#303630] border border-[#303630] bg-[#0B0D0C] opacity-65">
                    {completed.map((occ) => (
                      <li
                        key={occ.occurrenceId}
                        className="flex items-center justify-between px-4 py-2.5 text-xs"
                      >
                        <span>
                          <span className="font-bold tabular-nums mr-2">{occ.startTime}</span>
                          {occ.title[locale]}
                        </span>
                        <span className="text-[#929991]">{getCoachById(occ.coachId)?.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 03 // KÖZÖSSÉG ÉS SZEMLÉLET */}
      <section className="bg-[#171A18] text-[#F5F7F2] py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <DiagonalFrame className="aspect-[16/10]">
                <ResponsiveImage
                  imageId="community-group"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </DiagonalFrame>
            </div>
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                {t('home.communityNum')} // {t('home.communityTitle')}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase leading-[0.95]">
                {t('home.communityHeadline')}
              </h2>
              <p className="text-sm leading-relaxed text-[#929991]">{t('home.communityBody')}</p>

              <div className="grid gap-4 sm:grid-cols-3 pt-2">
                {pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="border-t-2 border-[#C6F432] bg-[#0B0D0C] p-4 space-y-1.5"
                  >
                    <h3 className="font-display text-xl font-extrabold uppercase">
                      {pillar.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#929991]">{pillar.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 // EDZŐK SPORTMAGAZIN-STÍLUSÚ SZEKCIÓ — VILÁGOS HÁTTÉR */}
      <section className="bg-[#F1F3EE] text-[#101210] py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#101210]/15 pb-6">
            <div>
              <span className="inline-block bg-[#101210] px-2.5 py-1 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                {t('home.coachesNum')} // {t('home.coachesTitle')}
              </span>
              <h2 className="mt-3 font-display text-5xl sm:text-6xl font-extrabold uppercase">
                {t('home.coachesTitle')}
              </h2>
            </div>
            <div className="max-w-md space-y-2">
              <p className="text-sm text-[#101210]/80">{t('home.coachesLead')}</p>
              <Link
                to={localizedPath('coaches')}
                className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-widest underline"
              >
                <span>{t('home.coachesAllCta')}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {featuredCoaches.map((coach, idx) => (
              <Link
                key={coach.id}
                to={localizedPath(`coaches/${coach.slug}`)}
                className={`group block border border-[#101210]/15 bg-white ${
                  idx % 2 === 1 ? 'lg:mt-6' : ''
                }`}
              >
                <DiagonalFrame className="aspect-[3/4] bg-[#101210]">
                  <ResponsiveImage
                    imageId={coach.imageId}
                    sizes="(max-width: 1024px) 50vw, 20vw"
                  />
                </DiagonalFrame>
                <div className="p-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#101210]/60">
                    {coach.role[locale]}
                  </p>
                  <h3 className="mt-0.5 font-display text-2xl font-extrabold uppercase group-hover:underline">
                    {coach.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 05 // BÉRLETEK RÖVID ÁTTEKINTÉSE */}
      <section className="bg-[#0B0D0C] text-[#F5F7F2] py-20 lg:py-24 border-t border-[#303630]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                {t('home.membershipsNum')} // {t('nav.memberships')}
              </span>
              <h2 className="mt-2 font-display text-5xl sm:text-6xl font-extrabold uppercase">
                {t('home.membershipsTitle')}
              </h2>
              <p className="mt-1 text-sm text-[#929991] max-w-xl">{t('home.membershipsLead')}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to={localizedPath('memberships')}
                className="border border-[#303630] bg-[#171A18] px-4 py-3 text-xs font-extrabold uppercase tracking-wider hover:border-[#C6F432]"
              >
                {t('home.membershipsCompareCta')}
              </Link>
              <Link
                to={localizedPath('membership-finder')}
                className="inline-flex items-center gap-1.5 bg-[#C6F432] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#101210] clip-chamfer"
              >
                <span>{t('home.membershipsFinderCta')}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredMemberships.map((plan) => (
              <div
                key={plan.id}
                className={`border p-6 flex flex-col justify-between space-y-6 ${
                  plan.highlighted
                    ? 'border-[#C6F432] bg-[#171A18]'
                    : 'border-[#303630] bg-[#171A18]'
                }`}
              >
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6F432]">
                    {plan.code}
                  </span>
                  <h3 className="font-display text-4xl font-extrabold uppercase">
                    {plan.name[locale]}
                  </h3>
                  <p className="text-xs text-[#929991]">{plan.tagline[locale]}</p>
                  <p className="font-display text-4xl font-extrabold text-[#F5F7F2] pt-2">
                    {formatPriceHuf(plan.priceHuf, locale)}{' '}
                    <span className="text-xs font-sans font-normal text-[#929991]">
                      {t('common.perMonth')}
                    </span>
                  </p>
                </div>
                <Link
                  to={localizedPath('memberships')}
                  className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#C6F432] hover:underline"
                >
                  <span>{t('common.learnMore')}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 // ELSŐ EDZÉS KEZDŐKNEK */}
      <section className="bg-[#171A18] text-[#F5F7F2] py-16 lg:py-20 border-t border-[#303630]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <DiagonalFrame className="aspect-[4/3]">
                <ResponsiveImage
                  imageId="first-session-gear"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </DiagonalFrame>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>
                  {t('home.firstSessionNum')} // {t('nav.firstSession')}
                </span>
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase leading-none">
                {t('home.firstSessionTitle')}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#929991] max-w-2xl">
                {t('home.firstSessionBody')}
              </p>
              <Link
                to={localizedPath('first-session')}
                className="inline-flex items-center gap-2 border border-[#C6F432] px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-[#C6F432] hover:bg-[#C6F432] hover:text-[#101210] transition-colors"
              >
                <span>{t('home.firstSessionCta')}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
