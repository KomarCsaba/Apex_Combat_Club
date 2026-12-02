import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';

export function AboutPage() {
  const { locale, t } = useLocale();

  const values =
    locale === 'hu'
      ? [
          {
            num: '01',
            title: 'Fegyelem és következetesség',
            body: 'A látványos, de fenntarthatatlan túlhajszolás helyett a heti ritmusra, a pontosságra és a tudatos ismétlésekre építünk.',
          },
          {
            num: '02',
            title: 'Sportágak együttműködése',
            body: 'Az állóharc, a földharc és az erőnléti felkészítés nem verseng egymással: egyetlen átlátható rendszerben támogatják egymást.',
          },
          {
            num: '03',
            title: 'Kezdőbarát belépés',
            body: 'Minden nagy terem az első lépéssel kezdődik. Külön figyelmet kapnak azok, akik még sosem húztak kesztyűt vagy gi-t.',
          },
          {
            num: '04',
            title: 'Edzői felügyelet és tisztelet',
            body: 'A biztonságos gyakorlás alapja az állandó szakmai jelenlét, a kontrollált intenzitás és az edzőpartner tisztelete.',
          },
        ]
      : [
          {
            num: '01',
            title: 'Discipline & Consistency',
            body: 'Instead of short-lived burnout, we build around repeatable weekly habits, punctuality, and deliberate mechanical reps.',
          },
          {
            num: '02',
            title: 'Connected Disciplines',
            body: 'Stand-up striking, mat grappling, and strength conditioning reinforce one another inside a single cohesive curriculum.',
          },
          {
            num: '03',
            title: 'Welcoming Onboarding',
            body: 'Every experienced athlete started as a newcomer. Dedicated beginner tracks keep the entry floor approachable and clear.',
          },
          {
            num: '04',
            title: 'Coaching Supervision & Respect',
            body: 'Active coach oversight, matched intensity, and mutual care for training partners form our non-negotiable standard.',
          },
        ];

  return (
    <>
      <SeoHead
        title={t('about.pageTitle')}
        description={t('about.pageSubtitle')}
        locale={locale}
      />

      <section className="bg-[#0B0D0C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end border-b border-[#303630] pb-12">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                APEX // CONCEPT & ETHOS
              </span>
              <h1 className="font-display text-5xl sm:text-8xl font-extrabold uppercase leading-[0.88]">
                {t('common.slogan')}
              </h1>
              <p className="text-lg font-medium text-[#C6F432]">{t('common.subSlogan')}</p>
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#929991]">
                {t('about.pageSubtitle')}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-video overflow-hidden border border-[#303630] clip-chamfer-lg">
                <ResponsiveImage
                  imageId="community-group"
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {values.map((v) => (
              <div key={v.num} className="border border-[#303630] bg-[#171A18] p-7 space-y-3">
                <span className="font-display text-3xl font-extrabold text-[#C6F432]">
                  {v.num}
                </span>
                <h2 className="font-display text-3xl font-extrabold uppercase">{v.title}</h2>
                <p className="text-sm leading-relaxed text-[#929991]">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
