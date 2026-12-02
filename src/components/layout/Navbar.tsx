import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import { useLocale } from '../../hooks/useLocale';
import { ApexLogo } from '../ui/ApexLogo';

export function Navbar() {
  const { locale, t, localizedPath, switchLocale } = useLocale();
  const { pathname } = useLocation();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [moreOpenPath, setMoreOpenPath] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;
  const moreOpen = moreOpenPath === pathname;
  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(mobileOpen) : next;
    setMobileOpenPath(resolved ? pathname : null);
  };
  const setMoreOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(moreOpen) : next;
    setMoreOpenPath(resolved ? pathname : null);
  };
  const prefersReduced = useReducedMotion();
  const moreRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (mobileOpenPath === pathname) {
          setMobileOpenPath(null);
          menuBtnRef.current?.focus();
        }
        setMoreOpenPath(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpenPath, pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpenPath(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const primaryLinks = [
    { to: localizedPath('disciplines'), label: t('nav.disciplines') },
    { to: localizedPath('schedule'), label: t('nav.schedule') },
    { to: localizedPath('coaches'), label: t('nav.coaches') },
    { to: localizedPath('memberships'), label: t('nav.memberships') },
    { to: localizedPath('about'), label: t('nav.about') },
  ];

  const secondaryLinks = [
    { to: localizedPath('membership-finder'), label: t('nav.membershipFinder') },
    { to: localizedPath('first-session'), label: t('nav.firstSession') },
    { to: localizedPath('facilities'), label: t('nav.facilities') },
    { to: localizedPath('competition-team'), label: t('nav.competition') },
    { to: localizedPath('personal-training'), label: t('nav.personalTraining') },
    { to: localizedPath('journal'), label: t('nav.journal') },
    { to: localizedPath('faq'), label: t('nav.faq') },
    { to: localizedPath('contact'), label: t('nav.contact') },
  ];

  const nextLocale = locale === 'hu' ? 'en' : 'hu';

  return (
    <header className="sticky top-0 z-40 border-b border-[#303630] bg-[#0B0D0C]/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          to={localizedPath('')}
          aria-label="APEX Combat Club"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-[#C6F432]"
        >
          <ApexLogo />
        </Link>

        {/* Asztali navigáció */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {primaryLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-semibold uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'text-[#C6F432]'
                    : 'text-[#F5F7F2]/85 hover:text-[#C6F432]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          {/* További aloldalak lenyíló menü */}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-[#F5F7F2]/85 hover:text-[#C6F432] transition-colors cursor-pointer"
            >
              <span>{t('nav.more')}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full mt-3 w-64 border border-[#303630] bg-[#171A18] p-2 shadow-2xl">
                {secondaryLinks.map((sub) => (
                  <NavLink
                    key={sub.to}
                    to={sub.to}
                    className={({ isActive }) =>
                      `block px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                        isActive
                          ? 'bg-[#C6F432] text-[#101210]'
                          : 'text-[#F5F7F2] hover:bg-[#0B0D0C] hover:text-[#C6F432]'
                      }`
                    }
                  >
                    {sub.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Jobb oldali műveletek: nyelvváltó + próbaedzés CTA + mobilmenü */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => switchLocale(nextLocale)}
            aria-label={t('common.switchLanguage')}
            data-testid="lang-switcher"
            className="inline-flex items-center gap-1.5 border border-[#303630] bg-[#171A18] px-3 py-2 text-xs font-bold uppercase tracking-widest text-[#F5F7F2] hover:border-[#C6F432] hover:text-[#C6F432] transition-colors cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-[#C6F432]" aria-hidden="true" />
            <span className={locale === 'hu' ? 'text-[#C6F432]' : 'text-[#929991]'}>HU</span>
            <span className="text-[#303630]">/</span>
            <span className={locale === 'en' ? 'text-[#C6F432]' : 'text-[#929991]'}>EN</span>
          </button>

          <Link
            to={localizedPath('trial')}
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#C6F432] px-4 py-2.5 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer hover:bg-[#d8ff5c] transition-colors"
          >
            <span>{t('common.trialCta')}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t('common.closeMenu') : t('common.openMenu')}
            data-testid="mobile-menu-toggle"
            className="inline-flex lg:hidden items-center justify-center border border-[#303630] bg-[#171A18] p-2.5 text-[#F5F7F2] hover:border-[#C6F432] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Teljes képernyős mobilmenü */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.more')}
            className="lg:hidden fixed inset-x-0 top-[73px] bottom-0 z-50 overflow-y-auto bg-[#0B0D0C] px-5 py-6 border-t border-[#303630]"
          >
            <div className="flex flex-col gap-6 pb-24">
              <div>
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#929991]">
                  {t('footer.colNavigation')}
                </p>
                <div className="grid grid-cols-1 divide-y divide-[#303630] border-y border-[#303630]">
                  {[...primaryLinks, ...secondaryLinks].map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-3.5 font-display text-2xl font-bold uppercase tracking-tight ${
                          isActive ? 'text-[#C6F432]' : 'text-[#F5F7F2]'
                        }`
                      }
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#929991]" aria-hidden="true" />
                    </NavLink>
                  ))}
                </div>
              </div>

              <Link
                to={localizedPath('trial')}
                className="flex items-center justify-center gap-2 bg-[#C6F432] py-4 text-sm font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer"
              >
                <span>{t('common.bookTrial')}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
