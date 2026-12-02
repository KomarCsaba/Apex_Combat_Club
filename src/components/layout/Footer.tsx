import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/site';
import { useLocale } from '../../hooks/useLocale';
import { ApexLogo } from '../ui/ApexLogo';

export function Footer() {
  const { locale, t, localizedPath } = useLocale();

  const col1 = [
    { to: localizedPath(''), label: t('nav.home') },
    { to: localizedPath('disciplines'), label: t('nav.disciplines') },
    { to: localizedPath('schedule'), label: t('nav.schedule') },
    { to: localizedPath('coaches'), label: t('nav.coaches') },
    { to: localizedPath('memberships'), label: t('nav.memberships') },
    { to: localizedPath('membership-finder'), label: t('nav.membershipFinder') },
  ];

  const col2 = [
    { to: localizedPath('first-session'), label: t('nav.firstSession') },
    { to: localizedPath('trial'), label: t('nav.trial') },
    { to: localizedPath('facilities'), label: t('nav.facilities') },
    { to: localizedPath('competition-team'), label: t('nav.competition') },
    { to: localizedPath('personal-training'), label: t('nav.personalTraining') },
  ];

  const col3 = [
    { to: localizedPath('about'), label: t('nav.about') },
    { to: localizedPath('journal'), label: t('nav.journal') },
    { to: localizedPath('faq'), label: t('nav.faq') },
    { to: localizedPath('contact'), label: t('nav.contact') },
  ];

  return (
    <footer className="border-t border-[#303630] bg-[#0B0D0C] text-[#F5F7F2] pb-20 md:pb-0">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        {/* Felső márkaüzenet és demonstrációs státusz */}
        <div className="grid gap-10 border-b border-[#303630] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <ApexLogo />
            <p className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#F5F7F2]">
              {t('common.slogan')}
            </p>
            <p className="text-sm text-[#929991] max-w-md leading-relaxed">
              {SITE_CONFIG.demoLocation[locale]}
            </p>
            <div className="inline-block border border-[#C6F432]/40 bg-[#C6F432]/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C6F432]">
              {t('common.demoBadge')}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#C6F432]">
                {t('footer.colNavigation')}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {col1.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[#F5F7F2]/80 hover:text-[#C6F432] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#C6F432]">
                {t('footer.colPrograms')}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {col2.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[#F5F7F2]/80 hover:text-[#C6F432] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#C6F432]">
                {t('footer.colInfo')}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {col3.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[#F5F7F2]/80 hover:text-[#C6F432] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Kötelező demonstrációs közlemény magyarul és angolul */}
        <div className="mt-8 grid gap-4 border border-[#303630] bg-[#171A18] p-5 text-xs text-[#929991] md:grid-cols-12 md:items-center">
          <div className="md:col-span-9 space-y-1.5">
            <p className="font-semibold text-[#F5F7F2]">{t('footer.demoDisclaimer')}</p>
            <p className="text-[11px] text-[#929991]">
              {locale === 'hu'
                ? 'APEX Combat Club is a fictional combat sports center web development concept. Coaches, classes, schedules, pricing, and application flows are for demonstration purposes only.'
                : 'Az APEX Combat Club egy fiktív küzdősportközpont webfejlesztési koncepciója. Az edzők, edzések, órarendek, árak és jelentkezési lehetőségek demonstrációs célokat szolgálnak.'}
            </p>
          </div>
          <div className="md:col-span-3 md:text-right text-[11px] uppercase tracking-wider text-[#929991]">
            {t('footer.rights')}
          </div>
        </div>
      </div>
    </footer>
  );
}
