import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const FIXED_NOW_ISO = '2026-12-02T17:00:00+01:00';

// A prerenderelt oldalak lazy route-chunkokon hydrálódnak; a tesztinterakcióknak
// meg kell várniuk a hidrációt, különben a beírt adatok elveszhetnek.
async function gotoApp(page: Page, url: string) {
  await page.goto(url);
  await page.waitForLoadState('networkidle');
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript((iso) => {
    window.__APEX_TEST_NOW__ = iso;
  }, FIXED_NOW_ISO);
});

test.describe('APEX Combat Club E2E Suite', () => {
  test('1-3, 23: Home load, navigation, discipline detail, and context-preserving language switch', async ({
    page,
    isMobile,
  }) => {
    await gotoApp(page, '/hu');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('A FEGYELEM FORMÁL.');
    await expect(page.getByTestId('home-next-class')).toContainText('17:30');

    // Navigate to Disciplines (desktop top nav vs mobile bottom nav) and open Muay Thai
    const navName = isMobile ? 'Mobile quick navigation' : 'Main navigation';
    await page.getByRole('navigation', { name: navName }).getByRole('link', { name: 'Sportágak' }).click();
    await expect(page).toHaveURL(/\/hu\/disciplines$/);

    await page.getByRole('link', { name: /Muay Thai/i }).first().click();
    await expect(page).toHaveURL(/\/hu\/disciplines\/muay-thai$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Muay Thai');

    // Switch language preserving subpath
    await page.getByTestId('lang-switcher').click();
    await expect(page).toHaveURL(/\/en\/disciplines\/muay-thai$/);
    await expect(page.getByRole('link', { name: /Book a Trial Session/i }).first()).toBeVisible();
  });

  test('4-13: Schedule weekly/daily views, week nav, filtering, parallel classes, modal, planner conflict, localStorage, and .ics export', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Desktop schedule grid & planner test');

    await gotoApp(page, '/hu/schedule');
    // 49 recurring + 1 special workshop on 2026-12-05 = 50
    await expect(page.getByTestId('schedule-count')).toContainText('50');

    // Week navigation
    const initialRange = await page.getByTestId('week-range-label').textContent();
    await page.getByRole('button', { name: /Következő hét/i }).click();
    await expect(page.getByTestId('week-range-label')).not.toHaveText(initialRange ?? '');
    await page.getByRole('button', { name: /Aktuális hét/i }).click();

    // Filtering updates URL & preserves on language switch
    await page.getByLabel('Sportág').selectOption('boxing');
    await expect(page).toHaveURL(/discipline=boxing/);
    await page.getByTestId('lang-switcher').click();
    await expect(page).toHaveURL(/\/en\/schedule\?discipline=boxing/);
    await page.getByTestId('lang-switcher').click();

    await page.getByRole('button', { name: /Szűrők visszaállítása/i }).click();

    // Open class detail modal from Monday 17:30 Boxing (parallel with Wrestling)
    await page.getByRole('button', { name: /Ökölvívás Kezdőknek/i }).first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('dialog').getByRole('button', { name: /Hozzáadás a tervemhez/i }).click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    // Add parallel Monday 17:30 Wrestling to trigger overlap conflict detection
    await page.getByRole('button', { name: /Birkózás: Álló kézharc/i }).first().click();
    await page.getByRole('dialog').getByRole('button', { name: /Hozzáadás a tervemhez/i }).click();
    await page.keyboard.press('Escape');

    await expect(page.getByText(/Időpont-ütközés észlelve/i)).toBeVisible();

    // Enable localStorage persistence and reload
    await page.getByLabel(/Mentés helyben/i).check();
    await page.reload();
    await page.waitForLoadState('networkidle');
    await expect(page.getByText(/Időpont-ütközés észlelve/i)).toBeVisible();

    // Verify .ics download trigger
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: /Exportálás/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('.ics');

    // Switch to daily view
    await page.getByRole('button', { name: /Napi lista/i }).click();
    await expect(page.getByRole('tablist')).toBeVisible();
  });

  test('14-16: Coaches catalog, individual coach profile, and interactive membership comparison', async ({
    page,
  }) => {
    await gotoApp(page, '/hu/coaches');
    await page.getByPlaceholder(/Keresés név/i).fill('Kardos');
    await expect(page.getByText('1 edző megjelenítve')).toBeVisible();
    await page.getByRole('link', { name: 'Kardos Bence' }).first().click();
    await expect(page).toHaveURL(/\/hu\/coaches\/bence-kardos$/);
    await expect(page.getByText(/Heti órarendi foglalkozások/i)).toBeVisible();

    await gotoApp(page, '/hu/memberships');
    await page.getByTestId('compare-toggle-performance').click();
    await expect(page.getByTestId('compare-toggle-performance')).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  test('17-18: Complete 5-step Membership Finder flow and deterministic recommendation', async ({
    page,
  }) => {
    await gotoApp(page, '/hu/membership-finder');
    await page.getByTestId('finder-goal-technique').click();
    await page.getByTestId('finder-next-btn').click();

    await page.getByTestId('finder-disc-muay-thai').click();
    await page.getByTestId('finder-next-btn').click();

    await page.getByTestId('finder-freq-3x').click();
    await page.getByTestId('finder-next-btn').click();

    await page.getByTestId('finder-next-btn').click();

    await expect(page.getByTestId('finder-result')).toBeVisible();
    await expect(page.getByTestId('finder-primary-name')).toHaveText('STRIKING');
  });

  test('19-21: Complete 6-step Trial Booking, past sessions excluded, edit flow, and no data transmission', async ({
    page,
  }) => {
    // Monitor network to confirm zero external form submissions
    const networkPosts: string[] = [];
    page.on('request', (req) => {
      if (req.method() === 'POST') networkPosts.push(req.url());
    });

    await gotoApp(page, '/hu/trial');
    await page.getByTestId('trial-disc-boxing').click();
    await page.getByTestId('trial-next-1').click();

    await page.getByTestId('trial-exp-complete-beginner').click();
    await page.getByTestId('trial-next-2').click();

    // Ensure earlier Wednesday 12:00 / 07:00 classes on 2026-12-02 (before 17:00) are not selectable
    await expect(page.getByTestId('trial-occ-2026-12-02__wed-0700-boxing')).toHaveCount(0);

    const firstOcc = page.locator('[data-testid^="trial-occ-"]').first();
    await firstOcc.click();
    await page.getByTestId('trial-next-3').click();

    await page.getByTestId('trial-fill-sample').click();
    await page.getByTestId('trial-next-4').click();

    // Edit step 1 and come back
    await page.getByRole('button', { name: 'Módosítás' }).first().click();
    await expect(page.getByRole('heading', { name: /1\. Sportág/i })).toBeVisible();
    await page.getByTestId('trial-next-1').click();
    await page.getByTestId('trial-next-2').click();
    await page.locator('[data-testid^="trial-occ-"]').first().click();
    await page.getByTestId('trial-next-3').click();
    await page.getByTestId('trial-next-4').click();

    await page.getByTestId('trial-confirm-btn').click();
    await expect(page.getByTestId('trial-confirmation')).toBeVisible();
    expect(networkPosts).toEqual([]);
  });

  test('22: Interactive SVG facility floorplan updates detail panel', async ({ page }) => {
    await gotoApp(page, '/hu/facilities');
    const detail = page.getByTestId('facility-detail-panel');
    await expect(detail).toContainText('Striking Zone');

    await page.getByTestId('floor-zone-grappling-arena').click();
    await expect(detail).toContainText('Grappling Arena');
  });

  test('24-25: Mobile navigation menu and mobile daily schedule view', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'Mobile-only viewport test');

    await gotoApp(page, '/hu');
    await page.getByTestId('mobile-menu-toggle').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    await gotoApp(page, '/hu/schedule');
    // Mobile defaults to daily list view with tablist
    await expect(page.getByRole('tablist')).toBeVisible();
  });

  test('26-28: Keyboard navigation, reduced motion, and axe-core accessibility across key routes', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    for (const route of ['/hu', '/hu/disciplines', '/hu/schedule', '/hu/memberships', '/hu/trial', '/hu/facilities']) {
      await gotoApp(page, route);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .analyze();
      expect(results.violations, `Axe violations on ${route}`).toEqual([]);
    }

    // Verify skip link reachable via Tab
    await gotoApp(page, '/hu');
    await page.keyboard.press('Tab');
    const skipLink = page.getByRole('link', { name: /Ugrás a fő tartalomhoz/i });
    await expect(skipLink).toBeFocused();
  });

  test('29-30: Direct subpage load and custom 404 route handling', async ({ page }) => {
    await gotoApp(page, '/en/journal/hogyan-valasszuk-ki-az-elso-kuzdosportunkat');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      /How to Choose Your First Combat Sport/i
    );

    await gotoApp(page, '/hu/non-existent-subpage-xyz');
    await expect(page.getByText('404')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/nem található/i);
  });
});
