import { test as base, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { LoginPage } from '@pages/LoginPage';
import { InventoryPage } from '@pages/InventoryPage';
import { CheckoutPage } from '@pages/CheckoutPage';
import { BookingClient } from '@api/BookingClient';
import { env } from '@config/env';

interface Fixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  checkoutPage: CheckoutPage;
  makeAxe: () => AxeBuilder;
  bookingApi: BookingClient;
  authedBookingApi: BookingClient;
}

/**
 * Single entry point for tests: `import { test, expect } from '@fixtures'`.
 * Page objects and API clients are injected, never constructed inside a test.
 */
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),

  makeAxe: async ({ page }, use) =>
    use(() => new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa'])),

  bookingApi: async ({ request }, use) => use(new BookingClient(request)),
  authedBookingApi: async ({ request }, use) => {
    const client = new BookingClient(request);
    await client.authenticate(env.API_USERNAME, env.API_PASSWORD);
    await use(client);
  },
});

export { expect };
