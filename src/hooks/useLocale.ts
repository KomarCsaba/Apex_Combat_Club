import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Locale } from '../types';

/**
 * Kiolvassa az aktuális nyelvet az URL útvonalból (/hu/... vagy /en/...),
 * szinkronizálja az i18next állapotát és megőrzi a query paramétereket nyelvváltáskor.
 */
export function useLocale() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();

  const segments = pathname.split('/').filter(Boolean);
  const firstSegment = segments[0];
  const locale: Locale = firstSegment === 'en' ? 'en' : 'hu';

  useEffect(() => {
    if (i18n.language !== locale) {
      void i18n.changeLanguage(locale);
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
  }, [i18n, locale]);

  const localizedPath = useCallback(
    (subPath: string, targetLocale: Locale = locale): string => {
      const cleaned = subPath.replace(/^\/+/, '');
      return cleaned ? `/${targetLocale}/${cleaned}` : `/${targetLocale}`;
    },
    [locale]
  );

  const getSwitchedLocaleUrl = useCallback(
    (nextLocale: Locale): string => {
      const rest =
        firstSegment === 'hu' || firstSegment === 'en'
          ? segments.slice(1).join('/')
          : segments.join('/');
      const base = rest ? `/${nextLocale}/${rest}` : `/${nextLocale}`;
      return `${base}${search}${hash}`;
    },
    [firstSegment, hash, search, segments]
  );

  const switchLocale = useCallback(
    (nextLocale: Locale) => {
      if (nextLocale === locale) return;
      navigate(getSwitchedLocaleUrl(nextLocale));
    },
    [getSwitchedLocaleUrl, locale, navigate]
  );

  return {
    locale,
    t,
    localizedPath,
    getSwitchedLocaleUrl,
    switchLocale,
  };
}
