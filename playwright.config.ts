import { defineConfig, devices } from '@playwright/test';

/** Tests e2e de la landing. Serveur dédié (port 4331), indépendant de `npm start` (4300). */
export default defineConfig({
  testDir: './e2e',
  outputDir: './test-results',
  fullyParallel: true,
  retries: 0,
  timeout: 120_000,
  expect: { timeout: 10_000 },
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4331',
    locale: 'fr-FR',
    timezoneId: 'Africa/Bangui',
    viewport: { width: 1440, height: 1000 },
    trace: 'retain-on-failure',
    navigationTimeout: 120_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } },
    },
  ],
  webServer: {
    command: 'npx ng serve --port 4331',
    url: 'http://localhost:4331',
    reuseExistingServer: false,
    timeout: 300_000,
  },
});
