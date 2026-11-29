import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { RegisterPage } from '../../pages/RegisterPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { AccountPage } from '../../pages/AccountPage';

const EMPTY_STORAGE_STATE = { cookies: [], origins: [] };

test.describe('Authentication Features Suite (20 Test Cases)', () => {
  test.describe('1. Guest Auth UI, Content & Navigation Flows', () => {
    test.use({ storageState: EMPTY_STORAGE_STATE });

    test(
      'TC-AUTH-01: Sign-In page (/auth/signin) renders all core UI elements and metadata',
      { tag: ['@auth', '@smoke', '@ui'] },
      async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await expect(page).toHaveTitle(/Masuk \| oyentembusptn\.ai/);
        await expect(loginPage.backLink).toBeVisible();
        await expect(loginPage.heading).toBeVisible();
        await expect(loginPage.subtitle).toBeVisible();
        await expect(loginPage.googleLoginBtn).toBeVisible();
        await expect(loginPage.googleLoginBtn).toBeEnabled();
        await expect(loginPage.appleLoginBtn).toBeVisible();
        await expect(loginPage.appleLoginBtn).toBeEnabled();
        await expect(loginPage.privacyNote).toBeVisible();
        await expect(loginPage.daftarLink).toBeVisible();
        await expect(loginPage.privacyPolicyLink).toBeVisible();
      }
    );

    test(
      'TC-AUTH-02: Sign-Up page (/daftar) renders all core UI elements and registration copy',
      { tag: ['@auth', '@smoke', '@ui'] },
      async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.goto();

        await expect(page).toHaveTitle(/Daftar \| oyentembusptn\.ai/);
        await expect(registerPage.backLink).toBeVisible();
        await expect(registerPage.heading).toBeVisible();
        await expect(registerPage.subtitle).toBeVisible();
        await expect(registerPage.googleRegisterBtn).toBeVisible();
        await expect(registerPage.googleRegisterBtn).toBeEnabled();
        await expect(registerPage.appleRegisterBtn).toBeVisible();
        await expect(registerPage.appleRegisterBtn).toBeEnabled();
        await expect(registerPage.privacyNote).toBeVisible();
        await expect(registerPage.masukLink).toBeVisible();
        await expect(registerPage.privacyPolicyLink).toBeVisible();
      }
    );

    test(
      'TC-AUTH-03: Cross-navigation between Sign-In ("Daftar") and Sign-Up ("Masuk") preserves default callbackUrl',
      { tag: ['@auth', '@navigation'] },
      async ({ page }) => {
        const loginPage = new LoginPage(page);
        const registerPage = new RegisterPage(page);

        await loginPage.goto();
        await expect(loginPage.daftarLink).toHaveAttribute('href', '/daftar?callbackUrl=%2Fberanda');

        await loginPage.daftarLink.click();
        await expect(page).toHaveURL(/\/daftar\?callbackUrl=%2Fberanda$/);
        await expect(registerPage.heading).toBeVisible();
        await expect(registerPage.masukLink).toHaveAttribute(
          'href',
          '/auth/signin?callbackUrl=%2Fberanda'
        );

        await registerPage.masukLink.click();
        await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=%2Fberanda$/);
        await expect(loginPage.heading).toBeVisible();
      }
    );

    test(
      'TC-AUTH-04: Custom callbackUrl query parameter is preserved across Sign-In and Sign-Up switching',
      { tag: ['@auth', '@navigation', '@regression'] },
      async ({ page }) => {
        const loginPage = new LoginPage(page);
        const registerPage = new RegisterPage(page);

        await loginPage.goto('?callbackUrl=%2Fjadwal');
        await expect(loginPage.daftarLink).toHaveAttribute('href', '/daftar?callbackUrl=%2Fjadwal');

        await loginPage.daftarLink.click();
        await expect(page).toHaveURL(/\/daftar\?callbackUrl=%2Fjadwal$/);
        await expect(registerPage.masukLink).toHaveAttribute(
          'href',
          '/auth/signin?callbackUrl=%2Fjadwal'
        );

        await registerPage.masukLink.click();
        await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=%2Fjadwal$/);
      }
    );

    test(
      'TC-AUTH-05: Back link ("← Kembali") and Privacy Policy ("Kebijakan Privasi") navigate to expected destinations',
      { tag: ['@auth', '@navigation'] },
      async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await expect(loginPage.backLink).toHaveAttribute('href', '/tryout/events');
        await loginPage.backLink.click();
        await expect(page).toHaveURL(/\/tryout\/events/);

        await loginPage.goto();
        await expect(loginPage.privacyPolicyLink).toHaveAttribute('href', '/privacy');
        await loginPage.privacyPolicyLink.click();
        await expect(page).toHaveURL(/\/privacy/);
      }
    );
  });

  test.describe('2. OAuth Triggers, Loading States & Error Handling', () => {
    test.use({ storageState: EMPTY_STORAGE_STATE });

    test(
      'TC-AUTH-06: Clicking "Masuk dengan Google" disables button with "Menghubungkan…" state and opens Google OAuth popup',
      { tag: ['@auth', '@oauth', '@smoke'] },
      async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        const popup = await loginPage.openGoogleOAuthPopup();
        try {
          await expect(loginPage.connectingBtn).toBeVisible();
          await expect(loginPage.connectingBtn).toBeDisabled();

          await popup.waitForLoadState('domcontentloaded');
          expect(popup.url()).toMatch(
            /oyentembusptn-ai\.firebaseapp\.com\/__\/auth\/handler|accounts\.google\.com/
          );
        } finally {
          await popup.close().catch(() => {});
        }
      }
    );

    test(
      'TC-AUTH-07: Clicking "Daftar dengan Google" on /daftar enters disabled loading state and opens Google OAuth popup',
      { tag: ['@auth', '@oauth'] },
      async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.goto();

        const popup = await registerPage.openGoogleOAuthPopup();
        try {
          await expect(registerPage.connectingBtn).toBeVisible();
          await expect(registerPage.connectingBtn).toBeDisabled();

          await popup.waitForLoadState('domcontentloaded');
          expect(popup.url()).toMatch(
            /oyentembusptn-ai\.firebaseapp\.com\/__\/auth\/handler|accounts\.google\.com/
          );
        } finally {
          await popup.close().catch(() => {});
        }
      }
    );

    test(
      'TC-AUTH-08: Apple Sign-In and Sign-Up buttons display unlinked-provider notice with target callback path',
      { tag: ['@auth', '@oauth', '@negative'] },
      async ({ page }) => {
        const loginPage = new LoginPage(page);
        const registerPage = new RegisterPage(page);

        await loginPage.goto();
        await loginPage.loginWithApple();
        await expect(loginPage.appleDemoNotice).toBeVisible();
        await expect(loginPage.appleDemoNotice).toContainText('/beranda');

        await registerPage.goto('?callbackUrl=%2Fjadwal');
        await registerPage.registerWithApple();
        await expect(registerPage.appleDemoNotice).toBeVisible();
        await expect(registerPage.appleDemoNotice).toContainText('/jadwal');
      }
    );

    test(
      'TC-AUTH-09: Sign-In page displays error alert ("Login gagal. Coba lagi.") for OAuth error query codes',
      { tag: ['@auth', '@negative', '@error-handling'] },
      async ({ page }) => {
        const loginPage = new LoginPage(page);

        for (const errorCode of ['OAuthSignin', 'AccessDenied']) {
          await loginPage.goto(`?error=${errorCode}`);
          await expect(loginPage.errorMessage).toBeVisible();
          await expect(loginPage.googleLoginBtn).toBeEnabled();
          await expect(loginPage.appleLoginBtn).toBeEnabled();
        }
      }
    );

    test(
      'TC-AUTH-10: Sign-Up page (/daftar?error=OAuthCallback) displays error message while keeping retry buttons active',
      { tag: ['@auth', '@negative', '@error-handling'] },
      async ({ page }) => {
        const registerPage = new RegisterPage(page);

        await registerPage.goto('?error=OAuthCallback');
        await expect(registerPage.errorMessage).toBeVisible();
        await expect(registerPage.googleRegisterBtn).toBeEnabled();
        await expect(registerPage.appleRegisterBtn).toBeEnabled();
      }
    );
  });

  test.describe('3. Unauthenticated Route Guards & Auth API Security Contracts', () => {
    test.use({ storageState: EMPTY_STORAGE_STATE });

    test(
      'TC-AUTH-11: Unauthenticated user visiting /beranda is redirected to /auth/signin with callbackUrl=/beranda',
      { tag: ['@auth', '@guard', '@security', '@smoke'] },
      async ({ page }) => {
        const loginPage = new LoginPage(page);

        await page.goto('/beranda', { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=%2Fberanda$/);
        await expect(loginPage.heading).toBeVisible();
      }
    );

    test(
      'TC-AUTH-12: Unauthenticated user visiting /akun is redirected to /auth/signin with callbackUrl=/akun',
      { tag: ['@auth', '@guard', '@security'] },
      async ({ page }) => {
        const loginPage = new LoginPage(page);

        await page.goto('/akun', { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=%2Fakun$/);
        await expect(loginPage.heading).toBeVisible();
        await expect(loginPage.daftarLink).toHaveAttribute('href', '/daftar?callbackUrl=%2Fakun');
      }
    );

    test(
      'TC-AUTH-13: POST /api/auth/session enforces CSRF Origin check (403), missing idToken (400), and forged idToken (401)',
      { tag: ['@auth', '@api', '@security', '@negative'] },
      async ({ request, baseURL }) => {
        const origin = baseURL || 'https://oyentembusptn.vercel.app';

        // Cross-origin / missing Origin header must be blocked with 403 Forbidden (CSRF defense)
        const csrfBlockedRes = await request.post('/api/auth/session', {
          headers: { Origin: 'https://evil.example.com' },
          data: { idToken: 'any-token' },
        });
        expect(csrfBlockedRes.status()).toBe(403);

        // Same-origin empty payload must return 400 Bad Request
        const emptyResponse = await request.post('/api/auth/session', {
          headers: { Origin: origin },
          data: {},
        });
        expect(emptyResponse.status()).toBe(400);
        const emptyBody = await emptyResponse.json();
        expect(emptyBody).toHaveProperty('error');

        // Same-origin forged JWT must return 401 Unauthorized without issuing session cookie
        const forgedResponse = await request.post('/api/auth/session', {
          headers: { Origin: origin },
          data: { idToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.forgedPayload.invalidSig' },
        });
        expect(forgedResponse.status()).toBe(401);
        expect(forgedResponse.headers()['set-cookie'] || '').not.toContain('oyen_session=');
      }
    );

    test(
      'TC-AUTH-14: Auth API enforces HTTP method whitelist (405 on GET/DELETE /api/auth/session) and expires cookie on POST /api/auth/signout',
      { tag: ['@auth', '@api', '@security'] },
      async ({ request }) => {
        const getSessionRes = await request.get('/api/auth/session');
        expect(getSessionRes.status()).toBe(405);

        const deleteSessionRes = await request.delete('/api/auth/session');
        expect(deleteSessionRes.status()).toBe(405);

        const signOutRes = await request.post('/api/auth/signout', { maxRedirects: 0 });
        expect(signOutRes.status()).toBe(303);
        expect(signOutRes.headers()['location']).toMatch(/\/$/);
        expect(signOutRes.headers()['set-cookie']).toContain('oyen_session=;');
        expect(signOutRes.headers()['set-cookie']).toContain('1970');
      }
    );
  });

  test.describe('4. Authenticated Session Lifecycle, Security & Sign-Out (Google Account)', () => {
    test(
      'TC-AUTH-15: Open-redirect protection blocks external callbackUrl and session cookie enforces HttpOnly + Secure flags',
      { tag: ['@auth', '@security', '@regression'] },
      async ({ page, context }) => {
        await page.goto('/auth/signin?callbackUrl=https%3A%2F%2Fevil.example.com', {
          waitUntil: 'domcontentloaded',
        });

        await expect(page).toHaveURL(/oyentembusptn\.vercel\.app\/beranda$/);
        expect(page.url()).not.toContain('evil.example.com');

        const jsAccessibleCookies = await page.evaluate(() => document.cookie);
        expect(jsAccessibleCookies).not.toContain('oyen_session');

        const cookies = await context.cookies();
        const sessionCookie = cookies.find((c) => c.name === 'oyen_session');
        expect(sessionCookie).toBeDefined();
        expect(sessionCookie?.httpOnly).toBe(true);
        expect(sessionCookie?.secure).toBe(true);
      }
    );

    test(
      'TC-AUTH-16: Authenticated Google user can access /beranda and /akun with verified profile details',
      { tag: ['@auth', '@smoke', '@e2e'] },
      async ({ page }) => {
        const dashboardPage = new DashboardPage(page);
        const accountPage = new AccountPage(page);

        await page.goto('/beranda', { waitUntil: 'domcontentloaded' });
        await expect(dashboardPage.welcomeHeading).toBeVisible();
        await expect(accountPage.accountMenuButton).toBeVisible();

        await accountPage.goto();
        await expect(accountPage.heading).toBeVisible();
        await expect(accountPage.loggedInIdentityText).toBeVisible();
        await expect(accountPage.deleteAccountHeading).toBeVisible();
      }
    );

    test(
      'TC-AUTH-17: Authenticated user visiting guest pages (/auth/signin and /daftar) is redirected to /beranda or internal callbackUrl',
      { tag: ['@auth', '@redirect', '@regression'] },
      async ({ page }) => {
        await page.goto('/auth/signin', { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveURL(/\/beranda$/);

        await page.goto('/daftar', { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveURL(/\/beranda$/);

        await page.goto('/auth/signin?callbackUrl=%2Fjadwal', { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveURL(/\/jadwal$/);
      }
    );

    test(
      'TC-AUTH-18: Authenticated header Account dropdown opens, closes on Escape key, and links to /akun',
      { tag: ['@auth', '@ui', '@e2e'] },
      async ({ page }) => {
        const accountPage = new AccountPage(page);

        await page.goto('/beranda', { waitUntil: 'networkidle' });
        await expect(accountPage.accountMenuButton).toBeVisible();

        await accountPage.openAccountMenu();
        await expect(accountPage.signOutButton).toBeVisible();
        await expect(accountPage.accountDropdownProfileLink).toBeVisible();

        await page.keyboard.press('Escape');
        await expect(accountPage.signOutButton).toBeHidden();

        await accountPage.openAccountMenu();
        await accountPage.accountDropdownProfileLink.click();
        await expect(page).toHaveURL(/\/akun$/);
        await expect(accountPage.heading).toBeVisible();
      }
    );

    test(
      'TC-AUTH-19: Clicking "Keluar" terminates session, redirects to home, and blocks subsequent /beranda access',
      { tag: ['@auth', '@logout', '@smoke', '@e2e'] },
      async ({ page, context }) => {
        const accountPage = new AccountPage(page);
        const loginPage = new LoginPage(page);

        await page.goto('/beranda', { waitUntil: 'networkidle' });
        await accountPage.signOut();

        await expect(page).toHaveURL(/^https:\/\/oyentembusptn\.vercel\.app\/$/);

        const remainingCookies = await context.cookies();
        expect(remainingCookies.find((c) => c.name === 'oyen_session')).toBeUndefined();

        await page.goto('/beranda', { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=%2Fberanda$/);
        await expect(loginPage.heading).toBeVisible();
      }
    );
  });

  test.describe('5. Responsive Mobile UX & Keyboard Accessibility on Auth Pages', () => {
    test.use({ storageState: EMPTY_STORAGE_STATE });

    test(
      'TC-AUTH-20: Auth pages (/auth/signin and /daftar) support keyboard Tab focus and mobile viewport (375x667) without overflow',
      { tag: ['@auth', '@a11y', '@responsive'] },
      async ({ page }) => {
        const loginPage = new LoginPage(page);
        const registerPage = new RegisterPage(page);

        await page.setViewportSize({ width: 375, height: 667 });
        await loginPage.goto();

        const hasHorizontalOverflowSignin = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(hasHorizontalOverflowSignin).toBe(false);

        const googleBtnBox = await loginPage.googleLoginBtn.boundingBox();
        expect(googleBtnBox).not.toBeNull();
        expect(googleBtnBox!.height).toBeGreaterThanOrEqual(40);
        expect(googleBtnBox!.width).toBeLessThanOrEqual(375);

        // Verify sequential keyboard Tab navigation reaches interactive controls
        await page.keyboard.press('Tab');
        await expect(loginPage.backLink).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(loginPage.googleLoginBtn).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(loginPage.appleLoginBtn).toBeFocused();

        await registerPage.goto();
        const hasHorizontalOverflowRegister = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(hasHorizontalOverflowRegister).toBe(false);
        await expect(registerPage.googleRegisterBtn).toBeVisible();
      }
    );
  });
});
