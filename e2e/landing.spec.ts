import AxeBuilder from '@axe-core/playwright';
import { expect, Page, test } from '@playwright/test';

function trackConsole(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

test('toutes les sections sont visibles, un seul h1', async ({ page }) => {
  const errors = trackConsole(page);
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Telecel Connect,');
  for (const name of [
    'Simplifiez votre quotidien',
    'Navigation',
    'Telecel Money',
    'Boutique de forfaits',
    'Vos services',
    "Sécurité d'abord",
    'Tutoriels',
  ]) {
    await expect(page.getByRole('heading', { name: new RegExp(name) }).first()).toBeVisible();
  }
  await expect(page.getByRole('banner')).toBeVisible();
  await expect(page.getByRole('contentinfo')).toContainText('EC-INNOV');
  expect(errors).toEqual([]);
});

test('boutons de store présents, désactivés sans lien ; réseaux masqués', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByLabel(/App Store/)).toHaveCount(2);
  await expect(page.getByLabel(/Google Play/)).toHaveCount(2);
  await expect(page.locator('a[href="#"]')).toHaveCount(0);
  await expect(page.getByLabel('Facebook')).toHaveCount(0);
  await expect(page.getByText('Retrouvez-nous sur')).toHaveCount(0);
});

test('tutoriels sans vidéo : « Bientôt disponible », lecture désactivée', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Bientôt disponible')).toHaveCount(3);
  await expect(page.getByRole('button', { name: /Lecture indisponible/ })).toHaveCount(3);
  for (const b of await page.getByRole('button', { name: /Lecture indisponible/ }).all()) {
    await expect(b).toBeDisabled();
  }
});

for (const [name, width, height] of [
  ['390', 390, 844],
  ['768', 768, 1024],
  ['1440', 1440, 1000],
] as const) {
  test(`rendu ${name} px : pas de débordement horizontal`, async ({ page }) => {
    const errors = trackConsole(page);
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    await page.screenshot({ path: `test-results/landing-${name}.png`, fullPage: true });
    expect(errors).toEqual([]);
  });
}

test('menu mobile : ouvre et expose les liens', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.getByRole('link', { name: 'Tutoriels' }).first()).toBeVisible();
});

test('accessibilité (axe, WCAG AA)', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(results.violations).toEqual([]);
});
