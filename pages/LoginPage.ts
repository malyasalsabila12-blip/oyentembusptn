import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly backLink: Locator;
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly googleLoginBtn: Locator;
  readonly appleLoginBtn: Locator;
  readonly connectingBtn: Locator;
  readonly privacyNote: Locator;
  readonly errorMessage: Locator;
  readonly appleDemoNotice: Locator;
  readonly daftarLink: Locator;
  readonly privacyPolicyLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.backLink = page.getByRole('link', { name: /Kembali/i });
    this.heading = page.getByRole('heading', { level: 1, name: 'Masuk ke akunmu' });
    this.subtitle = page.getByText('Lanjutkan tryout dan buka hasilmu.');
    this.googleLoginBtn = page.getByRole('button', { name: 'Masuk dengan Google' });
    this.appleLoginBtn = page.getByRole('button', { name: 'Masuk dengan Apple' });
    this.connectingBtn = page.getByRole('button', { name: 'Menghubungkan…' });
    this.privacyNote = page.getByText('Kami tidak menjual datamu. Akun bisa dihapus kapan saja.');
    this.errorMessage = page.getByText('Login gagal. Coba lagi.');
    this.appleDemoNotice = page.getByText(/Demo: login Apple belum disambungkan\./);
    this.daftarLink = page.getByRole('link', { name: 'Daftar' });
    this.privacyPolicyLink = page.getByRole('link', { name: 'Kebijakan Privasi' });
  }

  async goto(queryParams = '') {
    const target = queryParams ? `/auth/signin${queryParams}` : '/auth/signin';
    await this.page.goto(target, { waitUntil: 'networkidle' });
  }

  async loginWithGoogle() {
    await this.googleLoginBtn.click();
  }

  async loginWithApple() {
    await this.appleLoginBtn.click();
  }

  async openGoogleOAuthPopup() {
    const popupPromise = this.page.waitForEvent('popup', { timeout: 20000 });
    await this.googleLoginBtn.click();
    return await popupPromise;
  }

  async loginWithGoogleCredentials(email: string, password: string) {
    const popup = await this.openGoogleOAuthPopup();
    const emailInput = popup.locator('#identifierId');
    await emailInput.waitFor({ state: 'visible', timeout: 25000 });
    await emailInput.fill(email);
    await popup.locator('#identifierNext').click();

    const passwordInput = popup.locator('input[name="Passwd"]');
    await passwordInput.waitFor({ state: 'visible', timeout: 20000 });
    await passwordInput.fill(password);
    await popup.locator('#passwordNext').click();

    // Handle optional Google OAuth consent screen if prompted
    await popup.waitForTimeout(3000);
    if (!popup.isClosed()) {
      const continueBtn = popup.getByRole('button', { name: /Continue|Lanjutkan|Allow|Izinkan/i });
      if (await continueBtn.isVisible().catch(() => false)) {
        await continueBtn.click();
      }
    }

    await expect(this.page).toHaveURL(/\/beranda/, { timeout: 30000 });
  }
}
