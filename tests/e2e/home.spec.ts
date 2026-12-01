import { expect, test } from '@playwright/test';

test('3D scene engages and hidden overlays are inert', async ({ page }) => {
  await page.goto('/');
  await page.mouse.move(10, 10);
  await page.mouse.move(200, 200);
  await expect(page.locator('body')).toHaveClass(/immersive/, { timeout: 20_000 });
  await expect(page.locator('#gl')).toBeVisible();
  await expect(page.locator('.ov[data-page="1"]')).toHaveAttribute('inert', '');
  await expect(page.locator('.ov[data-page="0"]')).not.toHaveAttribute('inert', '');
});

test('reduced motion stays flat and never downloads three.js', async ({ page }) => {
  const lazy: string[] = [];
  page.on('request', (r) => { if (/\/_astro\/(three|keyboard-scene)[.-]/.test(r.url())) lazy.push(r.url()); });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForTimeout(3000);
  await expect(page.locator('body')).not.toHaveClass(/immersive/);
  expect(lazy).toEqual([]);
});

test('mini keyboard switches layers', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); // keep flat for a stable layout
  await page.goto('/');
  await page.getByRole('button', { name: '⇪ Cursor' }).click();
  await expect(page.getByRole('button', { name: '⇪ Cursor' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#minikbd .mk.co').first()).toBeVisible();
});

test('short landscape viewport stays flat with a usable Download CTA', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto('/');
  await page.mouse.move(10, 10);
  await page.mouse.move(200, 200);
  await page.waitForTimeout(3000);
  await expect(page.locator('body')).not.toHaveClass(/immersive/);
  await expect(page.locator('html')).not.toHaveClass(/immersive-pending/);
  const cta = page.locator('[data-cta] a').first();
  await expect(cta).toBeVisible();
  await cta.click({ trial: true });
});

test('shrinking below the immersive size falls back to the flat, scrollable page', async ({ page }) => {
  await page.goto('/');
  await page.mouse.move(10, 10);
  await page.mouse.move(200, 200);
  await expect(page.locator('body')).toHaveClass(/immersive/, { timeout: 20_000 });
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator('[data-cta] a').first()).toBeVisible();
  await expect(page.locator('.ov[data-page="3"]')).not.toHaveAttribute('inert', '');
  await page.mouse.wheel(0, 600);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
});

test('arrow keys on a focused control do not turn the page', async ({ page }) => {
  await page.goto('/');
  await page.mouse.move(10, 10);
  await page.mouse.move(200, 200);
  await expect(page.locator('body')).toHaveClass(/immersive/, { timeout: 20_000 });
  await page.locator('#dots button').first().focus();
  for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowDown');
  await page.waitForTimeout(1500);
  await expect(page.locator('#pgCur')).toHaveText('1');
  // Control: the same keys on the page itself do turn it.
  await page.locator('#dots button').first().blur();
  for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowDown');
  await expect(page.locator('#pgCur')).not.toHaveText('1', { timeout: 10_000 });
});

/** Jump the immersive home to card `idx` (data-page) with its page dots, and wait until that card is shown at rest. */
async function turnTo(page: import('@playwright/test').Page, idx: number) {
  await page.getByRole('tab', { name: `Page ${idx + 1}` }).click();
  const card = page.locator(`.ov[data-page="${idx}"]`);
  await expect(card).toHaveClass(/\bshow\b/, { timeout: 15_000 });
  await expect.poll(() => card.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
}

test('home names the newest capabilities and links to every feature', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('link', { name: /See everything it does/ })).toHaveAttribute('href', '/features/');
  await expect(page.getByText(/Record macros/)).toBeVisible();
  await expect(page.getByText(/Share your setup/)).toBeVisible();
});

test('new home lines fit the smallest immersive viewport', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 640 });
  await page.goto('/');
  await page.mouse.move(10, 10);
  await page.mouse.move(200, 200);
  await expect(page.locator('body')).toHaveClass(/immersive/, { timeout: 20_000 });
  await turnTo(page, 1);
  await expect(page.locator('.ov[data-page="1"]').getByRole('link', { name: /See everything it does/ })).toBeInViewport();
  await turnTo(page, 2);
  await expect(page.locator('.ov[data-page="2"]').getByText(/Record macros/)).toBeInViewport();
});

test('new home lines are reachable on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  for (const t of [/See everything it does/, /Record macros/]) {
    const el = page.getByText(t);
    await el.scrollIntoViewIfNeeded();
    await expect(el).toBeInViewport();
  }
});
