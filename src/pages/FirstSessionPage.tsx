import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Info } from 'lucide-react';
import { DISCIPLINES, RECURRING_CLASSES, getDisciplineById } from '../content';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { LevelBadge } from '../components/ui/LevelBadge';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';

export function FirstSessionPage() {
  const { locale, t, localizedPath } = useLocale();
  const [selectedDiscId, setSelectedDiscId] = useState<string>('boxing');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const discipline = getDisciplineById(selectedDiscId) ?? DISCIPLINES[0]!;
  const beginnerClasses = RECURRING_CLASSES.filter((c) => c.level === 'beginner').slice(0, 6);

  const toggleItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const faqCards =
    locale === 'hu'
      ? [
          {
            q: 'Szükséges korábbi küzdősport-tapasztalat?',
            a: 'Egyáltalán nem. A kezdő (Beginner) és minden szintű (All Levels) edzések pontosan azoknak szólnak, akik most ismerkednek a sportággal.',
          },
          {
            q: 'Milyen ruházatra van szükség?',
            a: 'Kényelmes póló és cipzár nélküli sportnadrág vagy leggings. Tatamin (BJJ, No-Gi, birkózás) mezítláb vagy zokni nélkül edzünk; a szőnyegen kívülre érdemes papucsot hozni.',
          },
          {
            q: 'Hogyan válasszak sportágat?',
            a: 'Ha az ütőtechnikák és a lábmunka érdekel, kezdd ökölvívással vagy kick-boxszal; ha a taktikus talajharc vonz, próbáld ki a BJJ vagy No-Gi alapozó órát; ha az erőnlét a fő cél, a Performance Lab jó belépő.',
          },
          {
            q: 'Milyen egy első csoportos edzés?',
            a: 'Közös bemelegítéssel indul, majd az edző rövid, jól követhető részekre bontja a mozdulatokat. Kezdőként nincs kötelező kemény sparring.',
          },
        ]
      : [
          {
            q: 'Do I need prior combat sports experience?',
            a: 'Not at all. Beginner and All-Levels sessions are specifically designed for people stepping onto the floor for the very first time.',
          },
          {
            q: 'What clothing should I bring?',
            a: 'A comfortable athletic T-shirt and zipper-free shorts or leggings. Mat arts train barefoot on the tatami; bring sandals for walking off the mat.',
          },
          {
            q: 'How should I pick a first discipline?',
            a: 'Choose Boxing or Kickboxing for footwork and stand-up rhythm; pick Gi BJJ or No-Gi for leverage and mat puzzle-solving; or start in the Performance Lab for pure conditioning.',
          },
          {
            q: 'What does a first group session feel like?',
            a: 'You start with a guided warm-up followed by step-by-step partner or bag drills at a comfortable pace. Heavy sparring is never part of a first beginner session.',
          },
        ];

  return (
    <>
      <SeoHead
        title={t('firstSession.pageTitle')}
        description={t('firstSession.pageSubtitle')}
        locale={locale}
      />

      <section className="bg-[#0B0D0C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center border-b border-[#303630] pb-12">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                APEX // ONBOARDING GUIDE
              </span>
              <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase leading-[0.9]">
                {t('firstSession.pageTitle')}
              </h1>
              <p className="max-w-2xl text-sm sm:text-base text-[#929991]">
                {t('firstSession.pageSubtitle')}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={localizedPath('trial')}
                  className="inline-flex items-center gap-2 bg-[#C6F432] px-6 py-3.5 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer"
                >
                  <span>{t('common.bookTrial')}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`${localizedPath('schedule')}?beginner=1`}
                  className="border border-[#303630] bg-[#171A18] px-5 py-3.5 text-xs font-extrabold uppercase tracking-widest hover:border-[#C6F432]"
                >
                  {t('schedule.beginnerOnly')}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden border border-[#303630] clip-chamfer-lg">
                <ResponsiveImage
                  imageId="first-session-gear"
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>

          {/* Gyakori kezdő kérdések */}
          <div className="grid gap-5 md:grid-cols-2">
            {faqCards.map((item, i) => (
              <div
                key={item.q}
                className="border border-[#303630] bg-[#171A18] p-6 space-y-2"
              >
                <span className="text-xs font-extrabold text-[#C6F432]">0{i + 1}</span>
                <h2 className="font-display text-2xl font-extrabold uppercase">{item.q}</h2>
                <p className="text-sm leading-relaxed text-[#929991]">{item.a}</p>
              </div>
            ))}
          </div>

          {/* Interaktív felszerelési ellenőrzőlista */}
          <div className="border border-[#303630] bg-[#171A18] p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
                {t('firstSession.checklistTitle')}
              </h2>
              <div className="flex items-start gap-2 text-xs text-[#929991]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F432]" aria-hidden="true" />
                <span>{t('firstSession.checklistDisclaimer')}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {DISCIPLINES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDiscId(d.id)}
                  aria-pressed={selectedDiscId === d.id}
                  className={`border px-3 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                    selectedDiscId === d.id
                      ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                      : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2] hover:border-[#C6F432]'
                  }`}
                >
                  {d.name[locale]}
                </button>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="border border-[#303630] bg-[#0B0D0C] p-5 space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#C6F432]">
                  {t('disciplines.requiredLabel')}
                </h3>
                <ul className="space-y-2">
                  {discipline.requiredEquipment[locale].map((eq) => {
                    const key = `${discipline.id}-req-${eq}`;
                    const done = Boolean(checkedItems[key]);
                    return (
                      <li key={key}>
                        <label className="flex items-center gap-3 text-sm cursor-pointer">
                          <input
                            type="checkbox"
                            checked={done}
                            onChange={() => toggleItem(key)}
                            className="h-4 w-4 accent-[#C6F432]"
                          />
                          <span className={done ? 'line-through text-[#929991]' : ''}>{eq}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="border border-[#303630] bg-[#0B0D0C] p-5 space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#929991]">
                  {t('disciplines.optionalLabel')}
                </h3>
                <ul className="space-y-2">
                  {discipline.optionalEquipment[locale].map((eq) => {
                    const key = `${discipline.id}-opt-${eq}`;
                    const done = Boolean(checkedItems[key]);
                    return (
                      <li key={key}>
                        <label className="flex items-center gap-3 text-sm cursor-pointer text-[#929991]">
                          <input
                            type="checkbox"
                            checked={done}
                            onChange={() => toggleItem(key)}
                            className="h-4 w-4 accent-[#C6F432]"
                          />
                          <span className={done ? 'line-through' : ''}>{eq}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* Kezdőknek ajánlott heti órák */}
          <div className="space-y-4">
            <h2 className="font-display text-3xl font-extrabold uppercase">
              {t('schedule.beginnerOnly')}
            </h2>
            <div className="grid gap-3 md:grid-cols-3">
              {beginnerClasses.map((cls) => (
                <div
                  key={cls.id}
                  className="border border-[#303630] bg-[#171A18] p-4 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between font-bold text-[#C6F432]">
                    <span>{t(`days.${cls.dayOfWeek}`)}</span>
                    <span>
                      {cls.startTime}–{cls.endTime}
                    </span>
                  </div>
                  <p className="font-display text-2xl font-extrabold uppercase">
                    {cls.title[locale]}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <LevelBadge level={cls.level} />
                    <Link
                      to={`${localizedPath('trial')}?discipline=${cls.disciplineId}`}
                      className="inline-flex items-center gap-1 font-bold uppercase text-[#C6F432]"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t('common.trialCta')}</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
