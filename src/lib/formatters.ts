import { formatInTimeZone } from 'date-fns-tz';
import { hu as huLocale, enUS as enLocale } from 'date-fns/locale';
import { SITE_CONFIG } from '../config/site';
import type { Locale, LocalizedText } from '../types';

/** Kétnyelvű szöveg biztonságos feloldása. */
export function tText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

/** HUF ár egységes, lokalizált megjelenítése. */
export function formatPriceHuf(amount: number, locale: Locale): string {
  const formatted = new Intl.NumberFormat(locale === 'hu' ? 'hu-HU' : 'en-US').format(amount);
  return locale === 'hu' ? `${formatted} Ft` : `${formatted} HUF`;
}

/** ISO dátum (YYYY-MM-DD) lokalizált megjelenítése Europe/Budapest időzónában. */
export function formatDateLocalized(dateIso: string, locale: Locale, pattern?: string): string {
  const dateObj = new Date(`${dateIso}T12:00:00Z`);
  const fmt = pattern ?? (locale === 'hu' ? 'yyyy. MMM d., EEEE' : 'EEE, MMM d, yyyy');
  return formatInTimeZone(dateObj, SITE_CONFIG.timezone, fmt, {
    locale: locale === 'hu' ? huLocale : enLocale,
  });
}

/** Rövid hónap-nap dátumformátum az órarendi oszlopfejlécekhez. */
export function formatShortDate(dateIso: string, locale: Locale): string {
  const dateObj = new Date(`${dateIso}T12:00:00Z`);
  return formatInTimeZone(
    dateObj,
    SITE_CONFIG.timezone,
    locale === 'hu' ? 'MM. dd.' : 'MMM d',
    { locale: locale === 'hu' ? huLocale : enLocale }
  );
}
