import { test as setup } from '@fixtures';
import { STORAGE_STATE } from '@config/paths';
import { users } from '@data/users';

setup('log in as standard user', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await inventoryPage.expectLoaded();
  await page.context().storageState({ path: STORAGE_STATE });
});
