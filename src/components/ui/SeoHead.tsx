import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/site';
import type { Locale } from '../../types';

interface SeoHeadProps {
  title: string;
  description: string;
  locale: Locale;
}

/**
 * Kliensoldali metaadat-szinkronizáció útvonalváltáskor (a build-idejű prerender
 * ugyanezeket a tageket statikusan is beleírja az elkészült HTML-fájlokba).
 */
export function SeoHead({ title, description, locale }: SeoHeadProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = `${title} | ${SITE_CONFIG.brandName}`;
    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('name=')) {
          const nameVal = selector.match(/name="([^"]+)"/)?.[1];
          if (nameVal) el.setAttribute('name', nameVal);
        } else if (selector.includes('property=')) {
          const propVal = selector.match(/property="([^"]+)"/)?.[1];
          if (propVal) el.setAttribute('property', propVal);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:type"]', 'content', 'website');
    setMeta('meta[name="robots"]', 'content', SITE_CONFIG.allowIndexing ? 'index, follow' : 'noindex, nofollow');

    const normalizedPath = pathname.startsWith('/en') || pathname.startsWith('/hu')
      ? pathname
      : `/${locale}${pathname === '/' ? '' : pathname}`;

    const setLink = (rel: string, href: string, hreflang?: string) => {
      const selector = hreflang
        ? `link[rel="${rel}"][hreflang="${hreflang}"]`
        : `link[rel="${rel}"]:not([hreflang])`;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        if (hreflang) el.setAttribute('hreflang', hreflang);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    const rest = normalizedPath.replace(/^\/(hu|en)/, '');

    if (SITE_CONFIG.baseUrl) {
      setLink('canonical', `${SITE_CONFIG.baseUrl}${normalizedPath}`);
      setLink('alternate', `${SITE_CONFIG.baseUrl}/hu${rest}`, 'hu');
      setLink('alternate', `${SITE_CONFIG.baseUrl}/en${rest}`, 'en');
      setLink('alternate', `${SITE_CONFIG.baseUrl}/hu${rest}`, 'x-default');
    } else {
      // Beégetett példadomain helyett domain nélküli metaadatokat hagyunk, ha
      // a build nem kapott VITE_SITE_URL értéket.
      document
        .querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]')
        .forEach((el) => el.remove());
    }
  }, [description, locale, pathname, title]);

  return null;
}
