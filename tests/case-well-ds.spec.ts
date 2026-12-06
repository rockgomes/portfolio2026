import { test, expect } from '@playwright/test';

// The Well design system case study (Figma sketch 719:1628). The page shows the system itself: the colour wall, the
// Button taken apart, the contrast table, the homepage properties panel with the Well Button and Input, and real screens with pins.
const PAGE = '/project/well---design-system';

test('summary and sections', async ({ page }) => {
  await page.goto(PAGE);
  const s = page.locator('[data-case-summary]');
  await expect(s.locator('h1')).toHaveText('Well design system');
  await expect(s.locator('.sub')).toHaveText('Well · 2026 · design system');
  await expect(page.locator('main h2:not(.label)')).toHaveText(["The colours that are Well's", 'The Button, taken apart', 'Accessibility', 'Try the parts', 'In the product']);
});

test('the colour wall shows 70 swatches in 7 families', async ({ page }) => {
  await page.goto(PAGE);
  const wall = page.locator('[data-colour-wall]');
  await expect(wall.locator('.family')).toHaveCount(7);
  await expect(wall.locator('li')).toHaveCount(70);
  await expect(wall.locator('li').nth(5)).toContainText('#014c6b');
});

test('the contrast table works the numbers out, and every Well pair passes', async ({ page }) => {
  await page.goto(PAGE);
  const row = page.locator('[data-contrast-table] tbody tr', { hasText: 'Red button text' });
  await expect(row.locator('[data-well]')).toHaveText('5.3 passes');
  await expect(page.locator('[data-contrast-table] tbody tr')).toHaveCount(10);
  await expect(page.locator('[data-contrast-table] [data-well]', { hasText: 'fails' })).toHaveCount(0);
});

test('the playground is the homepage properties panel, with the Well Button', async ({ page }) => {
  await page.goto(PAGE);
  const panel = page.locator('[data-pg="button"]');
  const button = panel.locator('[data-pg-demo]');
  await expect(panel.locator('.props')).toHaveCount(1);
  await expect(button).toHaveCSS('background-color', 'rgb(1, 76, 107)');
  await expect(panel.locator('[data-pg-lines] li').first()).toContainText('color/button/primary/bg');
  await panel.locator('[data-prop="state"]').click();
  await expect(panel.locator('[data-prop="state"]')).toHaveText('Hover ▾');
  await expect(button).toHaveCSS('background-color', 'rgb(1, 61, 86)');
  await panel.locator('[data-prop="variant"]').click();
  await panel.locator('[data-prop="variant"]').click();
  await expect(panel.locator('[data-prop="variant"]')).toHaveText('Destructive ▾');
  await expect(panel.locator('[data-pg-lines] li').first()).toContainText('color/button/destructive/bg-hover');
  await panel.locator('[data-prop="label"]').fill('Save');
  await expect(button).toContainText('Save');
  await panel.locator('[data-prop="show"]').click();
  await expect(button.locator('[data-ico]:visible')).toHaveCount(0);
  await expect(page.locator('[data-well-pg]')).not.toContainText('shadcn');
});

test('pictures are sharp: 2x files, shown at their real size', async ({ page }) => {
  await page.goto(PAGE);
  const screen = page.locator('#product [data-inspect] img').first();
  await screen.scrollIntoViewIfNeeded();
  await expect.poll(() => screen.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(2560);
  expect(await screen.evaluate((img: HTMLImageElement) => img.width)).toBeLessThanOrEqual(1280);
});

test('the Input tab shows the Input, and its error state uses the error token', async ({ page }) => {
  await page.goto(PAGE);
  const pg = page.locator('[data-well-pg]');
  await expect(pg.locator('[data-pg="input"]')).toBeHidden();
  await pg.getByRole('tab', { name: 'Input' }).click();
  const panel = pg.locator('[data-pg="input"]');
  await expect(panel).toBeVisible();
  for (let i = 0; i < 3; i++) await panel.locator('[data-prop="state"]').click();
  await expect(panel.locator('[data-prop="state"]')).toHaveText('Error ▾');
  await expect(panel.locator('[data-field]')).toHaveCSS('border-color', 'rgb(216, 6, 6)');
  await expect(panel.locator('[data-pg-lines]')).toContainText('color/feedback/error');
});

test('pins: the Button has 2 parts, the screens have 7 and 5', async ({ page }) => {
  await page.goto(PAGE);
  await expect(page.locator('#button [data-inspect] [data-layer]')).toHaveCount(2);
  const screens = page.locator('#product [data-inspect]');
  await expect(screens).toHaveCount(2);
  await expect(screens.nth(0).locator('[data-layer]')).toHaveCount(7);
  await expect(screens.nth(1).locator('[data-layer]')).toHaveCount(5);
});

test('hidden from the homepage until its card is ready', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator(`a[href="${PAGE}"]`)).toHaveCount(0);
});

for (const width of [320, 400]) {
  test(`no sideways scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 860 });
    await page.goto(PAGE);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  });
}
