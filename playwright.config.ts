import { defineConfig, devices } from '@playwright/test';
import * as path from 'path';
import { loadEnvFile } from './utils/env';

loadEnvFile();

const STORAGE_STATE = path.join(__dirname, 'playwright/.auth/user.json');

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 45_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [
    ['html'],
    ['allure-playwright', { 
      outputFolder: 'allure-results',
      suiteTitle: false,
    }],
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://oyentembusptn.vercel.app',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'Desktop Web',
      use: {
        ...devices['Desktop Chrome'],
        storageState: STORAGE_STATE,
      },
      dependencies: ['setup'],
    },
    {
      name: 'Realme 5 Pro',
      use: {
        ...devices['Pixel 5'], // Base mobile emulation
        storageState: STORAGE_STATE,
        viewport: { width: 412, height: 915 }, // Realme 5 Pro physical/css ratio
      },
      dependencies: ['setup'],
    },
  ],
});
