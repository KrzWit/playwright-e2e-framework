import { test } from '@fixtures';
import { users } from '@data/users';

// These tests exercise the login form itself, so they start logged out.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user lands on the inventory @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('locked-out user sees an error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  const invalid = [
    { case: 'empty username', username: '', password: 'x', error: 'Username is required' },
    { case: 'empty password', username: 'x', password: '', error: 'Password is required' },
    { case: 'wrong password', username: 'standard_user', password: 'nope', error: /do not match/ },
  ];

  for (const { case: name, username, password, error } of invalid) {
    test(`rejects ${name}`, async ({ loginPage }) => {
      await loginPage.login(username, password);
      await loginPage.expectError(error);
    });
  }
});
