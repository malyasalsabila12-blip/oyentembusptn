import { test as setup, chromium, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { LoginPage } from '../pages/LoginPage';
import { loadEnvFile } from '../utils/env';

loadEnvFile();

export const AUTH_FILE = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate Google test user and persist session state', async ({ baseURL }) => {
  setup.setTimeout(90_000);
  const targetBaseUrl = baseURL || 'https://oyentembusptn.vercel.app';

  // Reuse existing storageState if session cookie is still active
  if (fs.existsSync(AUTH_FILE)) {
    const verifyBrowser = await chromium.launch({ headless: true });
    try {
      const verifyContext = await verifyBrowser.newContext({
        baseURL: targetBaseUrl,
        storageState: AUTH_FILE,
      });
      const verifyPage = await verifyContext.newPage();
      await verifyPage.goto('/beranda', { waitUntil: 'domcontentloaded' });
      const heading = verifyPage.getByRole('heading', { level: 1, name: /Halo,/ });
      const isStillValid = await heading
        .waitFor({ state: 'visible', timeout: 8000 })
        .then(() => true)
        .catch(() => false);

      if (isStillValid && verifyPage.url().includes('/beranda')) {
        await verifyBrowser.close();
        return;
      }
    } finally {
      await verifyBrowser.close().catch(() => {});
    }
  }

  const email = process.env.GOOGLE_EMAIL;
  const password = process.env.GOOGLE_PASSWORD;

  if (!email || !password) {
    throw new Error(
      'Missing GOOGLE_EMAIL or GOOGLE_PASSWORD environment variables, and no valid session found at playwright/.auth/user.json. ' +
        'Copy .env.example to .env and configure your Google test account credentials.'
    );
  }

  // Launch system Chrome with AutomationControlled disabled so Google OAuth allows login
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: false,
    args: ['--disable-blink-features=AutomationControlled'],
  });

  try {
    const context = await browser.newContext({ baseURL: targetBaseUrl });
    const page = await context.newPage();
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.loginWithGoogleCredentials(email, password);

    await expect(page.getByRole('heading', { level: 1, name: /Halo,/ })).toBeVisible({
      timeout: 15000,
    });

    fs.mkdirSync(path.dirname(AUTH_FILE), { recursive: true });
    await context.storageState({ path: AUTH_FILE });
  } finally {
    await browser.close();
  }
});
