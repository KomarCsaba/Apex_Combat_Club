import { useSyncExternalStore } from 'react';

declare global {
  interface Window {
    /** Opcionális rögzített tesztóra automatizált E2E tesztekhez (ISO string). */
    __APEX_TEST_NOW__?: string;
  }
}

const MINUTE_MS = 60_000;

function parseNow(value: string | null | undefined): Date | null {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

let serverNowKey: string | null = null;
let serverNowCache: Date | null = null;

// A szerver- és a hidrációkori kliensoldali pillanatkép a buildidőbélyeg,
// így a statikus HTML és az első kliensrender egyezik. A useSyncExternalStore
// getServerSnapshot hívásainak stabil hivatkozást kell adniuk, ezért az
// eredményt a bemenetkulcs alapján gyorstárazzuk.
function getServerNow(): Date {
  const metaRaw =
    typeof document === 'undefined'
      ? null
      : (document
          .querySelector('meta[name="apex-build-time"]')
          ?.getAttribute('content') ?? null);
  const injectedRaw =
    (globalThis as { __APEX_BUILD_TIME__?: string }).__APEX_BUILD_TIME__ ?? null;
  const testRaw = typeof window === 'undefined' ? null : (window.__APEX_TEST_NOW__ ?? null);
  const key = metaRaw ?? injectedRaw ?? testRaw;
  if (key !== serverNowKey || !serverNowCache) {
    serverNowKey = key;
    serverNowCache = (key ? parseNow(key) : null) ?? new Date();
  }
  return serverNowCache;
}

let liveMinute = -1;
let liveNow: Date | null = null;
let cachedTestNowKey: string | null = null;
let cachedTestNow: Date | null = null;

// A getSnapshot hívásoknak percenként stabil hivatkozást kell adniuk,
// különben a useSyncExternalStore végtelen újrarenderelésbe kerül.
function getLiveNow(): Date {
  if (typeof window !== 'undefined' && window.__APEX_TEST_NOW__) {
    if (window.__APEX_TEST_NOW__ !== cachedTestNowKey) {
      cachedTestNowKey = window.__APEX_TEST_NOW__;
      cachedTestNow = parseNow(window.__APEX_TEST_NOW__);
    }
    if (cachedTestNow) return cachedTestNow;
  }
  const minute = Math.floor(Date.now() / MINUTE_MS);
  if (minute !== liveMinute || !liveNow) {
    liveMinute = minute;
    liveNow = new Date();
  }
  return liveNow;
}

function subscribeToMinute(onStoreChange: () => void): () => void {
  if (typeof window !== 'undefined' && window.__APEX_TEST_NOW__) return () => {};
  const timer = window.setInterval(onStoreChange, MINUTE_MS);
  return () => window.clearInterval(timer);
}

/**
 * Aktuális időpontot ad vissza (percenként frissülve), támogatva a determinisztikus
 * tesztórát Playwright/unit tesztek során. Hydration után a useSyncExternalStore
 * automatikusan az élő budapesti időpontra vált, így a statikus buildoldal sem
 * mutat elavult "mai" adatot.
 */
export function useNowBudapest(): Date {
  return useSyncExternalStore(subscribeToMinute, getLiveNow, getServerNow);
}
