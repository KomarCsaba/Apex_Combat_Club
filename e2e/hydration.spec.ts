import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

// Összes prerenderelt route végigolvasása a dist könyvtárból, így az új oldalak
// automatikusan bekerülnek a hydration-ellenőrzésbe.
import { fileURLToPath } from 'node:url';

const distDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const routes: string[] = [];

(function walk(dir: string) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) {
      walk(full);
    } else if (entry === 'index.html') {
      const rel = path.relative(distDir, full).split(path.sep).join('/');
      routes.push('/' + rel.replace(/\/index\.html$/, '').replace(/^index\.html$/, ''));
    }
  }
})(distDir);
routes.push('/404.html');

test.describe('prerenderelt oldalak hydrationje', () => {
  for (const route of routes) {
    test(`nincs hydration hiba: ${route}`, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });
      page.on('pageerror', (err) => errors.push(String(err)));

      await page.goto(route, { waitUntil: 'domcontentloaded' });
      // A React 19 hidrációja a modulok betöltése után aszinkron fut; rövid
      // türelmi idő után ellenőrizzük a konzolhibákat.
      await page.waitForTimeout(500);

      const hydrationErrors = errors.filter((e) =>
        /418|did not match|hydrat/i.test(e)
      );
      expect(hydrationErrors, `hydrációs hibák a ${route} oldalon`).toEqual([]);
    });
  }
});
