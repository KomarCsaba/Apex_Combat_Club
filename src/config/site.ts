// Az APEX Combat Club központi konfigurációs adatai és útvonal-leképezései.

export const SITE_CONFIG = {
  brandName: 'APEX Combat Club',
  shortName: 'APEX',
  timezone: 'Europe/Budapest',
  baseUrl: 'https://apex-combat-club-demo.example',
  demoEmail: 'hello@apex-combat-demo.example',
  demoPhone: '+36 1 000 0000 (DEMO)',
  demoLocation: {
    hu: 'Budapest, IX. kerület – Koncepcionális ipari zóna (fiktív lokáció)',
    en: 'Budapest, District IX – Conceptual Industrial Zone (fictional location)',
  },
  openingHours: {
    weekdays: '06:30 – 21:30',
    saturday: '08:30 – 16:00',
    sunday: '09:30 – 14:00',
  },
  // Alapértelmezésben a fiktív sportközpont oldalait noindex jelöléssel védjük.
  allowIndexing:
    typeof import.meta !== 'undefined' &&
    import.meta.env?.VITE_ALLOW_INDEXING === 'true',
} as const;

export const ROUTE_SEGMENTS = [
  '',
  'disciplines',
  'schedule',
  'coaches',
  'memberships',
  'membership-finder',
  'first-session',
  'trial',
  'facilities',
  'competition-team',
  'personal-training',
  'about',
  'journal',
  'faq',
  'contact',
] as const;

/** Heti 4,33 hetes átlagos hónap-számítási szorzó dokumentálva a bérletválasztóhoz */
export const WEEKS_PER_MONTH_FACTOR = 4.33;
