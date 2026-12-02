import { Link } from 'react-router-dom';
import { AlertCircle, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';

export function CompetitionTeamPage() {
  const { locale, t, localizedPath } = useLocale();

  const stages =
    locale === 'hu'
      ? [
          {
            title: '1. Alapok',
            desc: 'Testtartás, védekező fegyelem, biztonságos esés és rendszeres jelenlét a kezdő és minden szintű órákon.',
          },
          {
            title: '2. Rendszeres edzés',
            desc: 'Heti állandó rutin kialakítása és stabil technikai alapok felépítése kontrollált páros gyakorlással.',
          },
          {
            title: '3. Technikai fejlődés',
            desc: 'Összetett kombinációk, átmenetek és az adott szakág szabályrendszerének tudatos megértése.',
          },
          {
            title: '4. Edzői értékelés',
            desc: 'A szakági edzők személyes visszajelzése alapján történő egyéni felkészültségi egyeztetés – fix határidő nélkül.',
          },
          {
            title: '5. Versenyzői felkészülés',
            desc: 'Felügyelt szituációs edzőmérkőzések, kiegészítő Performance Lab munka és egyéni célkitűzések.',
          },
          {
            title: '6. Esetleges versenyrészvétel',
            desc: 'Kizárólag edzői jóváhagyással és a sportoló saját döntése alapján megvalósuló amatőr vagy szabályozott indulás.',
          },
        ]
      : [
          {
            title: '1. Foundations',
            desc: 'Posture, defensive discipline, safe falling mechanics, and steady attendance in beginner and open classes.',
          },
          {
            title: '2. Consistent Training',
            desc: 'Establishing a repeatable weekly rhythm and controlled partner drilling habits.',
          },
          {
            title: '3. Technical Development',
            desc: 'Layered combinations, transitions, and learning the specific rule sets of your chosen discipline.',
          },
          {
            title: '4. Coach Evaluation',
            desc: 'Individual readiness dialogue with head coaches based on composure and defense—never on a fixed calendar promise.',
          },
          {
            title: '5. Competition Preparation',
            desc: 'Supervised situational practice rounds, tailored Performance Lab conditioning, and tactical goal setting.',
          },
          {
            title: '6. Optional Competition Entry',
            desc: 'Only pursued with joint coach approval and athlete consent under sanctioned amateur or regulated formats.',
          },
        ];

  const principles =
    locale === 'hu'
      ? [
          'Sportágspecifikus technikai fejlődés',
          'Edzői értékelés alapú továbblépés',
          'Kizárólag felügyelt edzőmérkőzések',
          'Támogató Performance Lab erőnlét',
          'Versenyszabályok pontos megismerése',
          'Biztonságos, felelős felkészülési kultúra',
        ]
      : [
          'Discipline-specific technical depth',
          'Coach-evaluated progression gates',
          'Strictly supervised practice sparring',
          'Targeted Performance Lab conditioning',
          'Clear rule-set fluency',
          'Safe, sustainable preparation culture',
        ];

  return (
    <>
      <SeoHead
        title={t('competition.pageTitle')}
        description={t('competition.pageSubtitle')}
        locale={locale}
      />

      <section className="bg-[#0B0D0C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center border-b border-[#303630] pb-12">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                APEX // COMPETITION PATHWAY
              </span>
              <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase leading-[0.9]">
                {t('competition.pageTitle')}
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-[#929991]">
                {t('competition.pageSubtitle')}
              </p>
              <ul className="grid gap-2 sm:grid-cols-2 text-xs pt-2">
                {principles.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#C6F432]" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#303630] clip-chamfer-lg">
                <ResponsiveImage
                  imageId="competition-focus"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          {/* 6 lépcsős koncepcionális fejlődési útvonal */}
          <div className="space-y-6">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase">
              {t('competition.pathwayTitle')}
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stages.map((st, idx) => (
                <div
                  key={st.title}
                  className="border border-[#303630] bg-[#171A18] p-6 space-y-2.5"
                >
                  <span className="inline-block bg-[#C6F432] px-2 py-0.5 text-[10px] font-extrabold text-[#101210]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold uppercase">{st.title}</h3>
                  <p className="text-xs leading-relaxed text-[#929991]">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-3 border border-[#303630] bg-[#171A18] p-5 text-xs text-[#929991]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F432]" aria-hidden="true" />
            <p>{t('competition.disclaimer')}</p>
          </div>

          <div>
            <Link
              to={`${localizedPath('schedule')}?level=competition`}
              className="inline-flex items-center gap-2 bg-[#C6F432] px-6 py-3.5 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer"
            >
              <span>{t('common.viewSchedule')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
