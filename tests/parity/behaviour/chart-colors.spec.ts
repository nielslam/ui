import { expect, test } from '@playwright/test';
import { apps, open } from '../helpers';

for (const [name, url] of Object.entries(apps)) {
  test(`${name}: the chart colours follow the theme`, async ({ page }) => {
    await open(page, url);
    const first = page.locator('#chart-colors span').first();
    const line = page.locator('#chart-colors path').first();
    await expect(first).toHaveCSS('background-color', 'rgb(23, 25, 29)');
    await expect(line).toHaveCSS('stroke', 'rgb(23, 25, 29)');
    await page.evaluate(() => (document.documentElement.dataset.theme = 'dark'));
    await expect(first).toHaveCSS('background-color', 'rgb(241, 243, 245)');
    // As plain values, what readChartColors gives a canvas.
    const value = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--ff-color-chart-1').trim(),
    );
    expect(value).toBe('#f1f3f5');
  });
}
