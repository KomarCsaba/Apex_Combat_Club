import { useEffect, useState } from 'react';

declare global {
  interface Window {
    /** Opcionális rögzített tesztóra automatizált E2E tesztekhez (ISO string). */
    __APEX_TEST_NOW__?: string;
  }
}

function resolveInitialNow(): Date {
  if (typeof window !== 'undefined' && window.__APEX_TEST_NOW__) {
    const parsed = new Date(window.__APEX_TEST_NOW__);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return new Date();
}

/**
 * Aktuális időpontot ad vissza (percenként frissülve), támogatva a determinisztikus
 * tesztórát Playwright/unit tesztek során.
 */
export function useNowBudapest(): Date {
  const [now, setNow] = useState<Date>(resolveInitialNow);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.__APEX_TEST_NOW__) {
      return;
    }
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return now;
}
