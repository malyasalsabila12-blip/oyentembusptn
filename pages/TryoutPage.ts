import { Locator, Page } from '@playwright/test';

export class TryoutPage {
  readonly page: Page;
  readonly main: Locator;
  readonly listingHeading: Locator;
  readonly activeEventCard: Locator;
  readonly activeTryoutHeading: Locator;
  readonly activeStatus: Locator;
  readonly startTryoutLink: Locator;
  readonly archiveHeading: Locator;
  readonly archiveEventTitles: Locator;
  readonly archiveActionLinks: Locator;
  readonly showMoreArchiveButton: Locator;
  readonly emptyCategoryNotice: Locator;
  readonly eventDetailHeading: Locator;
  readonly eventDetailBackLink: Locator;
  readonly eventScheduleRows: Locator;
  readonly timerRules: Locator;
  readonly stepsHeading: Locator;
  readonly formatHeading: Locator;
  readonly scoreHeading: Locator;
  readonly faqHeading: Locator;
  readonly faqItems: Locator;
  readonly notFoundHeading: Locator;
  readonly notFoundEventsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.main = page.getByRole('main');
    this.listingHeading = page.getByRole('heading', {
      name: /Satu tryout baru tiap minggu\. Gratis\./,
    });
    this.activeEventCard = this.main.locator('article').first();
    this.activeTryoutHeading = this.main.getByRole('heading', {
      name: /Tryout Mingguan SNBT #\d+/,
    }).first();
    this.activeStatus = this.main.getByText('Sedang dibuka', { exact: true });
    this.startTryoutLink = this.main.getByRole('link', { name: 'Kerjakan sekarang' });
    this.archiveHeading = this.main.locator('h1, h2, h3').filter({ hasText: /arsip/i });
    this.archiveEventTitles = this.main.locator('p').filter({
      hasText: /Tryout Mingguan/,
    });
    this.archiveActionLinks = this.main.getByRole('link', {
      name: /Kerjakan ulang|Lihat hasil/,
    });
    this.showMoreArchiveButton = this.main.getByRole('button', {
      name: /Tampilkan \d+ lagi/,
    });
    this.emptyCategoryNotice = this.main.getByText(
      /Belum ada tryout kategori ini yang dibuka/
    );
    this.eventDetailHeading = this.main.getByRole('heading', {
      name: /Tryout Mingguan SNBT #\d+/,
    });
    this.eventDetailBackLink = this.main.getByRole('link', { name: 'Semua tryout' });
    this.eventScheduleRows = this.main.locator('table tbody tr');
    this.timerRules = this.main.getByText(/Tiap subtes punya timer sendiri/);
    this.stepsHeading = this.main.getByRole('heading', {
      name: /Tiga langkah, setiap minggu/,
    });
    this.formatHeading = this.main.getByRole('heading', {
      name: /160 soal, 195 menit, tujuh bagian/,
    });
    this.scoreHeading = this.main.getByRole('heading', {
      name: /Skormu bisa dijelaskan/,
    });
    this.faqHeading = this.main.getByRole('heading', { name: 'Pertanyaan soal tryout' });
    this.faqItems = this.main.locator('details');
    this.notFoundHeading = this.main.getByRole('heading', {
      name: 'Halaman ini belum dibuat',
    });
    this.notFoundEventsLink = this.main.getByRole('link', {
      name: 'Lihat tryout minggu ini',
    });
  }

  categoryFilter(label: string): Locator {
    return this.main.getByRole('tab').filter({
      hasText: new RegExp(`^${label}`),
    });
  }
}
