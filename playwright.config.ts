import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';
import { STORAGE_STATE } from './src/config/paths';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  reporter: isCI ? [['blob'], ['github'], ['list']] : [['html', { open: 'never' }], ['list']],

  use: {
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    // Logs in once and saves the session, so UI tests start already authenticated.
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
      use: { baseURL: env.UI_BASE_URL },
    },
    ...(['Desktop Chrome', 'Desktop Firefox', 'Desktop Safari'] as const).map((device, i) => ({
      name: ['chromium', 'firefox', 'webkit'][i]!,
      testDir: './tests/ui',
      dependencies: ['setup'],
      use: { ...devices[device], baseURL: env.UI_BASE_URL, storageState: STORAGE_STATE },
    })),
    {
      name: 'mobile',
      testDir: './tests/ui',
      grep: /@smoke/,
      dependencies: ['setup'],
      use: { ...devices['Pixel 7'], baseURL: env.UI_BASE_URL, storageState: STORAGE_STATE },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: env.API_BASE_URL,
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
  ],
});
