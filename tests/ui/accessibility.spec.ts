import { test, expect } from '@fixtures';

test.describe('Accessibility (WCAG 2 A/AA)', () => {
  test('login page has no critical violations', async ({ page, loginPage, makeAxe }) => {
    await page.context().clearCookies();
    await loginPage.goto();
    const { violations } = await makeAxe().analyze();
    const critical = violations.filter((v) => v.impact === 'critical');
    expect(critical, critical.map((v) => `${v.id}: ${v.help}`).join('\n')).toEqual([]);
  });

  test('inventory page: report violations', async ({ inventoryPage, makeAxe }, testInfo) => {
    await inventoryPage.goto();
    const results = await makeAxe().analyze();
    // The demo app has known issues; attach the full report instead of failing the build.
    await testInfo.attach('axe-results.json', {
      body: JSON.stringify(results.violations, null, 2),
      contentType: 'application/json',
    });
    expect(results.url).toContain('/inventory.html');
    testInfo.annotations.push({
      type: 'a11y',
      description: `${results.violations.length} violation type(s) found`,
    });
  });
});
