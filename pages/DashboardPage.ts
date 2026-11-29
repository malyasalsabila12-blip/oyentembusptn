import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly main: Locator;
  readonly primaryNavigation: Locator;
  readonly welcomeHeading: Locator;
  readonly startMissionBtn: Locator;
  readonly joinMissionBtn: Locator;
  readonly drillMathBtn: Locator;
  readonly missionProgressBar: Locator;
  readonly nextMissionHeading: Locator;
  readonly reminderLink: Locator;
  readonly patternDrillLink: Locator;
  readonly questionPrompt: Locator;
  readonly answerOptions: Locator;
  readonly freePracticeBtn: Locator;
  readonly todayHeading: Locator;
  readonly streakSummary: Locator;
  readonly weeklyTryoutHeading: Locator;
  readonly weeklyTryoutLink: Locator;
  readonly accuracyHeading: Locator;
  readonly predictedScoreHeading: Locator;
  readonly learningToolsHeading: Locator;
  readonly strategyLink: Locator;
  readonly darkModeBtn: Locator;
  readonly learningMenuBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.main = page.getByRole('main');
    this.primaryNavigation = page.getByRole('navigation', { name: 'Utama' });
    this.welcomeHeading = page.getByRole('heading', { name: /Halo,/ });
    this.startMissionBtn = page.getByRole('button', { name: /Mulai misi/i });
    this.joinMissionBtn = page.getByRole('button', { name: /Mulai misi|Ikut misi/i });
    this.drillMathBtn = page.getByRole('button', { name: /Drill matematika/ });
    this.missionProgressBar = page.getByRole('progressbar', { name: 'Progres misi hari ini' });
    this.nextMissionHeading = page.getByRole('heading', {
      name: /Drill matematika: 5 soal PK & PM/,
    });
    this.reminderLink = page.getByRole('link', { name: 'Pasang pengingat' });
    this.patternDrillLink = page.getByRole('link', { name: /Drill pola:/ });
    this.questionPrompt = page.getByText(/Rata-rata lima bilangan adalah 12/).first();
    this.answerOptions = page.getByRole('radio');
    this.freePracticeBtn = page.getByRole('button', { name: 'Latihan bebas per subtes' });
    this.todayHeading = page.getByRole('heading', { name: 'Hari ini' });
    this.streakSummary = page.getByText(/\d+ hari beruntun/);
    this.weeklyTryoutHeading = page.getByRole('heading', { name: /Tryout Mingguan SNBT/ });
    this.weeklyTryoutLink = page.getByRole('link', { name: 'Lihat & kerjakan' });
    this.accuracyHeading = page.getByRole('heading', { name: 'Akurasi per subtes' });
    this.predictedScoreHeading = page.getByRole('heading', { name: 'Prediksi skor SNBT' });
    this.learningToolsHeading = page.getByRole('heading', { name: 'Alat belajar lain' });
    this.strategyLink = page.getByRole('link', { name: 'Ubah strategi' });
    this.darkModeBtn = page.getByRole('button', { name: /Mode gelap|Mode terang/ });
    this.learningMenuBtn = page.getByRole('button', { name: 'Belajar' });
  }

  async isUserLoggedIn() {
    return await this.welcomeHeading.isVisible();
  }

  async clickStartMission() {
    await this.startMissionBtn.click();
  }
}
