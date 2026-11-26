import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: process.env.CI ? 1 : 2,
  timeout: 20_000,
  expect: { timeout: 5_000 },
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4323',
    trace: 'retain-on-failure',
    ...devices['Desktop Chrome'],
  },
  webServer: {
    command: process.env.CI
      ? 'pnpm --filter @tui-components/docs exec astro preview --host 127.0.0.1 --port 4323 --ignore-lock'
      : 'pnpm build && pnpm --filter @tui-components/docs exec astro preview --host 127.0.0.1 --port 4323 --ignore-lock',
    url: 'http://127.0.0.1:4323/components/',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
