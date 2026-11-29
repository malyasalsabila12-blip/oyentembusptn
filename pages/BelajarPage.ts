import { Locator, Page } from '@playwright/test';

export class BelajarPage {
  readonly page: Page;
  readonly main: Locator;
  readonly practiceHeading: Locator;
  readonly masteryProgress: Locator;
  readonly drillCards: Locator;
  readonly recommendedDrill: Locator;
  readonly questionPrompt: Locator;
  readonly answerOptions: Locator;
  readonly hintLabel: Locator;
  readonly flashcardDecks: Locator;
  readonly videoTopicInput: Locator;
  readonly createVideoButton: Locator;
  readonly tutorInput: Locator;
  readonly tutorSendButton: Locator;
  readonly scheduleHeading: Locator;
  readonly monthHeading: Locator;
  readonly calendarReminderInput: Locator;
  readonly calendarDownloadButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.main = page.getByRole('main');
    this.practiceHeading = this.main.getByRole('heading', {
      name: 'Drill per pola soal.',
    });
    this.masteryProgress = this.main.getByText(/\d+\s*\/\s*18/);
    this.drillCards = this.main.getByRole('button').filter({
      hasText: 'Mulai drill',
    });
    this.recommendedDrill = this.main.getByRole('button').filter({
      hasText: 'Lanjut dari sini',
    });
    this.questionPrompt = this.main.getByText(/Rata-rata lima bilangan adalah 12/).first();
    this.answerOptions = this.main.getByRole('radio');
    this.hintLabel = this.main.getByText('Petunjuk', { exact: true });
    this.flashcardDecks = this.main.getByRole('button').filter({
      hasText: /\d+ kartu/,
    });
    this.videoTopicInput = this.main.getByPlaceholder('Contoh: Jelasin logaritma');
    this.createVideoButton = this.main.getByRole('button', {
      name: 'Buat video',
      exact: true,
    });
    this.tutorInput = this.main.getByPlaceholder(/Tanya Oyen apa saja/);
    this.tutorSendButton = this.main.getByRole('button', { name: 'Kirim' });
    this.scheduleHeading = this.main.getByRole('heading', {
      name: 'Sampai UTBK, hari demi hari',
    });
    this.monthHeading = this.main.getByRole('heading', {
      name: /^[A-Za-zÀ-ÿ]+ \d{4}$/,
    });
    this.calendarReminderInput = this.main.locator('input[type="time"]');
    this.calendarDownloadButton = this.main.getByRole('button', {
      name: 'Unduh (.ics)',
    });
  }

  drillCard(patternName: string): Locator {
    return this.drillCards.filter({ hasText: patternName });
  }

  flashcardDeck(deckName: string): Locator {
    return this.flashcardDecks.filter({ hasText: deckName });
  }
}
