import { test, expect } from '@fixtures';
import { buildCustomer } from '@data/factories';

test.describe('Checkout', () => {
  test('completes an order end to end @smoke', async ({ inventoryPage, checkoutPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Onesie');
    await inventoryPage.openCart();

    await expect(checkoutPage.cartItems).toHaveCount(2);
    await checkoutPage.fillCustomer(buildCustomer());
    await expect(checkoutPage.subtotal).toHaveText('Item total: $37.98');
    await checkoutPage.finish();
  });

  test('requires a postal code', async ({ inventoryPage, checkoutPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await checkoutPage.fillCustomer({ ...buildCustomer(), postalCode: '' });
    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });
});
