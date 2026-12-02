import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const root = process.cwd();
const outDir = path.join(root, 'docs', 'portfolio');
fs.mkdirSync(outDir, { recursive: true });

// Elindítjuk a helyi Vite preview szervert a tényleges production buildről.
const server = spawn('npx', ['vite', 'preview', '--port', '4179', '--host', '127.0.0.1'], {
  cwd: root,
  shell: true,
  stdio: 'ignore',
});

const baseUrl = 'http://127.0.0.1:4179';

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`${baseUrl}/hu`);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('Preview server failed to start');
}

try {
  await waitForServer();
  const browser = await chromium.launch();

  // 1. Asztali nézetek (1440x900)
  const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await desktopCtx.newPage();
  await page.addInitScript(() => {
    window.__APEX_TEST_NOW__ = '2026-12-02T17:00:00+01:00';
  });

  const snap = async (file, opts = {}) => {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(outDir, file), ...opts });
    console.log('Captured', file);
  };

  await page.goto(`${baseUrl}/hu`, { waitUntil: 'networkidle' });
  await snap('desktop-home.png');
  // Görgetés végig, hogy a lazy-loaded sportfotók is betöltődjenek a teljes oldalas felvételhez
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle');
  await snap('desktop-home-full.png', { fullPage: true });

  await page.goto(`${baseUrl}/hu/disciplines`, { waitUntil: 'networkidle' });
  await snap('disciplines-catalog.png');

  await page.goto(`${baseUrl}/hu/disciplines/muay-thai`, { waitUntil: 'networkidle' });
  await snap('discipline-detail.png');

  await page.goto(`${baseUrl}/hu/schedule`, { waitUntil: 'networkidle' });
  await snap('weekly-schedule.png');

  // Edzéstervező feltöltése 2 órával a képernyőképhez
  await page.getByRole('button', { name: /Ökölvívás Kezdőknek/i }).first().click();
  await page.getByRole('dialog').getByRole('button', { name: /Hozzáadás a tervemhez/i }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: /Birkózás: Álló kézharc/i }).first().click();
  await page.getByRole('dialog').getByRole('button', { name: /Hozzáadás a tervemhez/i }).click();
  await page.keyboard.press('Escape');
  await page.locator('#planner-heading').scrollIntoViewIfNeeded();
  await snap('training-planner.png');

  await page.goto(`${baseUrl}/hu/coaches/bence-kardos`, { waitUntil: 'networkidle' });
  await snap('coach-profile.png');

  await page.goto(`${baseUrl}/hu/memberships`, { waitUntil: 'networkidle' });
  await page.locator('#compare-heading').scrollIntoViewIfNeeded();
  await snap('membership-comparison.png');

  await page.goto(`${baseUrl}/hu/membership-finder`, { waitUntil: 'networkidle' });
  await page.getByTestId('finder-goal-technique').click();
  await page.getByTestId('finder-next-btn').click();
  await page.getByTestId('finder-disc-muay-thai').click();
  await page.getByTestId('finder-next-btn').click();
  await page.getByTestId('finder-freq-3x').click();
  await page.getByTestId('finder-next-btn').click();
  await page.getByTestId('finder-next-btn').click();
  await snap('membership-finder-result.png');

  await page.goto(`${baseUrl}/hu/trial`, { waitUntil: 'networkidle' });
  await snap('trial-booking.png');

  await page.goto(`${baseUrl}/hu/facilities`, { waitUntil: 'networkidle' });
  await snap('facilities-floorplan.png');

  await desktopCtx.close();

  // 2. Mobilos nézetek (390x844)
  const mobileCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const mPage = await mobileCtx.newPage();
  await mPage.addInitScript(() => {
    window.__APEX_TEST_NOW__ = '2026-12-02T17:00:00+01:00';
  });

  await mPage.goto(`${baseUrl}/hu`, { waitUntil: 'networkidle' });
  await mPage.evaluate(() => document.fonts.ready);
  await mPage.waitForTimeout(350);
  await mPage.screenshot({ path: path.join(outDir, 'mobile-home.png') });
  console.log('Captured mobile-home.png');

  await mPage.goto(`${baseUrl}/hu/schedule`, { waitUntil: 'networkidle' });
  await mPage.evaluate(() => document.fonts.ready);
  await mPage.waitForTimeout(350);
  await mPage.screenshot({ path: path.join(outDir, 'mobile-daily-schedule.png') });
  console.log('Captured mobile-daily-schedule.png');

  await mobileCtx.close();
  await browser.close();
} finally {
  server.kill();
}
