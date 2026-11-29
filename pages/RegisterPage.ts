import { Page, Locator } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;
  readonly backLink: Locator;
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly googleRegisterBtn: Locator;
  readonly appleRegisterBtn: Locator;
  readonly connectingBtn: Locator;
  readonly privacyNote: Locator;
  readonly errorMessage: Locator;
  readonly appleDemoNotice: Locator;
  readonly masukLink: Locator;
  readonly privacyPolicyLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.backLink = page.getByRole('link', { name: /Kembali/i });
    this.heading = page.getByRole('heading', { level: 1, name: 'Buat akun gratis' });
    this.subtitle = page.getByText('Cukup email atau akun Google. Tanpa kartu kredit.');
    this.googleRegisterBtn = page.getByRole('button', { name: 'Daftar dengan Google' });
    this.appleRegisterBtn = page.getByRole('button', { name: 'Daftar dengan Apple' });
    this.connectingBtn = page.getByRole('button', { name: 'Menghubungkan…' });
    this.privacyNote = page.getByText('Kami tidak menjual datamu. Akun bisa dihapus kapan saja.');
    this.errorMessage = page.getByText('Login gagal. Coba lagi.');
    this.appleDemoNotice = page.getByText(/Demo: login Apple belum disambungkan\./);
    this.masukLink = page.getByRole('link', { name: 'Masuk' });
    this.privacyPolicyLink = page.getByRole('link', { name: 'Kebijakan Privasi' });
  }

  async goto(queryParams = '') {
    const target = queryParams ? `/daftar${queryParams}` : '/daftar';
    await this.page.goto(target, { waitUntil: 'networkidle' });
  }

  async openGoogleOAuthPopup() {
    const popupPromise = this.page.waitForEvent('popup', { timeout: 20000 });
    await this.googleRegisterBtn.click();
    return await popupPromise;
  }

  async registerWithApple() {
    await this.appleRegisterBtn.click();
  }
}
