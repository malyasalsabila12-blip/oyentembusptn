import { Page, Locator } from '@playwright/test';

export class AccountPage {
  readonly page: Page;
  readonly accountMenuButton: Locator;
  readonly accountDropdownProfileLink: Locator;
  readonly signOutButton: Locator;
  readonly heading: Locator;
  readonly loggedInIdentityText: Locator;
  readonly deleteAccountHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.accountMenuButton = page.getByRole('button', { name: /^Akun / });
    this.accountDropdownProfileLink = page.getByRole('navigation', { name: 'Utama' }).getByRole('link', { name: 'Akun' });
    this.signOutButton = page.getByRole('button', { name: 'Keluar' });
    this.heading = page.getByRole('heading', { level: 1, name: 'Akun' });
    this.loggedInIdentityText = page.getByText(/Masuk sebagai .+ \(.+@.+\)\./);
    this.deleteAccountHeading = page.getByRole('heading', { name: 'Hapus akun' });
  }

  async goto() {
    await this.page.goto('/akun', { waitUntil: 'domcontentloaded' });
  }

  async openAccountMenu() {
    await this.accountMenuButton.click();
  }

  async signOut() {
    await this.openAccountMenu();
    await this.signOutButton.click();
  }
}
