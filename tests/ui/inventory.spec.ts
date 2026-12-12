import { test, expect } from '@fixtures';

test.describe('Inventory', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('shows the product list @smoke', async ({ inventoryPage }) => {
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('sorts by price, low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorts by name, Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.names();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('updates the cart badge', async ({ inventoryPage }) => {
    await inventoryPage.expectCartCount(0);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.expectCartCount(2);
  });

  test('still lists every product when images fail to load', async ({ page, inventoryPage }) => {
    // Network mocking: simulate a broken CDN and check the page still renders.
    await page.route('**/*.jpg', (route) => route.abort());
    await inventoryPage.goto();
    await expect(inventoryPage.items).toHaveCount(6);
  });
});
