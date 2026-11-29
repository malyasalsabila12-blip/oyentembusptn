import { test, expect } from '@playwright/test';
import { DashboardPage } from '../../pages/DashboardPage';
import { AccountPage } from '../../pages/AccountPage';

const EMPTY_STORAGE_STATE = { cookies: [], origins: [] };

test.describe('Dashboard Feature - Positive Test Cases', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/beranda', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Halo,/ })).toBeVisible();
  });

  test(
    'TC-DASH-01: Authenticated user can open the dashboard directly',
    { tag: ['@dashboard', '@positive', '@smoke'] },
    async ({ page }) => {
      await expect(page).toHaveURL(/\/beranda(?:\?.*)?$/);
    }
  );

  test(
    'TC-DASH-02: Dashboard displays the expected page title',
    { tag: ['@dashboard', '@positive', '@ui'] },
    async ({ page }) => {
      await expect(page).toHaveTitle(/Beranda \| oyentembusptn\.ai/);
    }
  );

  test(
    'TC-DASH-03: Dashboard greets the authenticated user',
    { tag: ['@dashboard', '@positive', '@ui'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.welcomeHeading).toBeVisible();
      await expect(dashboard.welcomeHeading).toContainText('Halo,');
    }
  );

  test(
    'TC-DASH-04: Dashboard shows the current study phase guidance',
    { tag: ['@dashboard', '@positive'] },
    async ({ page }) => {
      await expect(page.getByText(/Fase Fondasi pola:/)).toBeVisible();
    }
  );

  test(
    'TC-DASH-05: Primary navigation exposes the home and tryout destinations',
    { tag: ['@dashboard', '@positive', '@navigation'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.primaryNavigation.locator('a[href="/beranda"]').first())
        .toHaveAttribute('href', '/beranda');
      await expect(dashboard.primaryNavigation.getByRole('link', { name: 'Tryout' }))
        .toHaveAttribute('href', '/tryout/events');
    }
  );

  test(
    'TC-DASH-06: Daily mission progress is exposed as an accessible progress bar',
    { tag: ['@dashboard', '@positive', '@a11y'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.missionProgressBar).toBeVisible();
      await expect(dashboard.missionProgressBar).toHaveAttribute('aria-valuenow', /\d+/);
      await expect(dashboard.missionProgressBar).toHaveAttribute('aria-valuemax', /\d+/);
    }
  );

  test(
    'TC-DASH-07: Next mission card displays its title and guidance',
    { tag: ['@dashboard', '@positive'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.nextMissionHeading).toBeVisible();
      await expect(page.getByText(/Drill per tipe soal/)).toBeVisible();
    }
  );

  test(
    'TC-DASH-08: User can start the recommended mission',
    { tag: ['@dashboard', '@positive'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.startMissionBtn).toBeVisible();
      await expect(dashboard.startMissionBtn).toBeEnabled();
    }
  );

  test(
    "TC-DASH-09: Dashboard provides an action to join today's mission",
    { tag: ['@dashboard', '@positive'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.joinMissionBtn).toBeVisible();
      await expect(dashboard.joinMissionBtn).toBeEnabled();
    }
  );

  test(
    'TC-DASH-10: Daily mission list contains all three learning steps',
    { tag: ['@dashboard', '@positive'] },
    async ({ page }) => {
      await expect(page.getByRole('button', { name: /Drill matematika/ })).toBeVisible();
      await expect(page.getByRole('button', { name: /Mental membaca/ })).toBeVisible();
      await expect(page.getByRole('button', { name: /Kosakata & logika/ })).toBeVisible();
    }
  );

  test(
    'TC-DASH-11: Recommended pattern drill links to its practice route',
    { tag: ['@dashboard', '@positive', '@navigation'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.patternDrillLink).toHaveAttribute('href', /\/latihan\?pola=/);
    }
  );

  test(
    'TC-DASH-12: Reminder action links to the study schedule',
    { tag: ['@dashboard', '@positive', '@navigation'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.reminderLink).toHaveAttribute('href', '/jadwal');
    }
  );

  test(
    'TC-DASH-13: Dashboard displays the current practice question',
    { tag: ['@dashboard', '@positive'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.questionPrompt).toBeVisible();
    }
  );

  test(
    'TC-DASH-14: Practice question provides four enabled answer options',
    { tag: ['@dashboard', '@positive'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.answerOptions).toHaveCount(4);
      for (const option of await dashboard.answerOptions.all()) {
        await expect(option).toBeEnabled();
      }
    }
  );

  test(
    'TC-DASH-15: User can access free practice from the dashboard',
    { tag: ['@dashboard', '@positive'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.freePracticeBtn).toBeVisible();
      await expect(dashboard.freePracticeBtn).toBeEnabled();
    }
  );

  test(
    'TC-DASH-16: Today panel shows mission activity and streak information',
    { tag: ['@dashboard', '@positive'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.todayHeading).toBeVisible();
      await expect(dashboard.streakSummary).toBeVisible();
      await expect(page.getByText(/\d+\/\d+ soal misi/)).toBeVisible();
    }
  );

  test(
    'TC-DASH-17: Dashboard displays the weekly tryout details',
    { tag: ['@dashboard', '@positive'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.weeklyTryoutHeading).toBeVisible();
      await expect(page.getByText(/[\d.,]+ peserta/)).toBeVisible();
    }
  );

  test(
    'TC-DASH-18: Weekly tryout action links to its event page',
    { tag: ['@dashboard', '@positive', '@navigation'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.weeklyTryoutLink).toHaveAttribute('href', /^\/tryout\/events\//);
    }
  );

  test(
    'TC-DASH-19: Dashboard exposes the other study tools',
    { tag: ['@dashboard', '@positive', '@navigation'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.learningToolsHeading).toBeVisible();
      for (const linkName of ['Drill per pola', 'Tutor Oyen', 'Video penjelasan', 'Flashcard', 'Jadwal belajar', 'Clan PTN']) {
        await expect(dashboard.main.getByRole('link', { name: linkName })).toBeVisible();
      }
    }
  );

  test(
    'TC-DASH-20: Change-strategy action retains the dashboard as its next destination',
    { tag: ['@dashboard', '@positive', '@navigation'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.strategyLink).toHaveAttribute('href', '/mulai?next=%2Fberanda');
    }
  );

  test(
    'TC-DASH-21: Dark-mode control toggles its accessible name',
    { tag: ['@dashboard', '@positive', '@a11y'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.darkModeBtn).toHaveAttribute('aria-label', 'Mode gelap');
      await dashboard.darkModeBtn.click();
      await expect(dashboard.darkModeBtn).toHaveAttribute('aria-label', 'Mode terang');
      await dashboard.darkModeBtn.click();
      await expect(dashboard.darkModeBtn).toHaveAttribute('aria-label', 'Mode gelap');
    }
  );

  test(
    'TC-DASH-22: Learning navigation menu opens and closes',
    { tag: ['@dashboard', '@positive', '@navigation'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.learningMenuBtn).toHaveAttribute('aria-expanded', 'false');
      await dashboard.learningMenuBtn.click();
      await expect(dashboard.learningMenuBtn).toHaveAttribute('aria-expanded', 'true');
      await dashboard.learningMenuBtn.click();
      await expect(dashboard.learningMenuBtn).toHaveAttribute('aria-expanded', 'false');
    }
  );

  test(
    'TC-DASH-23: Account menu opens and exposes the account page link',
    { tag: ['@dashboard', '@positive', '@navigation'] },
    async ({ page }) => {
      const account = new AccountPage(page);
      await account.openAccountMenu();
      await expect(account.accountDropdownProfileLink).toBeVisible();
      await expect(account.accountDropdownProfileLink).toHaveAttribute('href', '/akun');
    }
  );
});

test.describe('Dashboard Feature - Negative Test Cases', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/beranda', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Halo,/ })).toBeVisible();
  });

  test(
    'TC-DASH-24: Mission progress value stays within the valid progress range',
    { tag: ['@dashboard', '@negative', '@validation'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      const currentValue = Number(await dashboard.missionProgressBar.getAttribute('aria-valuenow'));
      const maximumValue = Number(await dashboard.missionProgressBar.getAttribute('aria-valuemax'));
      expect(Number.isFinite(currentValue)).toBe(true);
      expect(Number.isFinite(maximumValue)).toBe(true);
      expect(currentValue).toBeGreaterThanOrEqual(0);
      expect(currentValue).toBeLessThanOrEqual(maximumValue);
    }
  );

  test(
    'TC-DASH-25: Accuracy panel explains that results need answered questions',
    { tag: ['@dashboard', '@negative', '@empty-state'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.accuracyHeading).toBeVisible();
      await expect(page.getByText(/Muncul setelah kamu menjawab soal pertama/)).toBeVisible();
    }
  );

  test(
    'TC-DASH-26: Score prediction is withheld until enough mission data is available',
    { tag: ['@dashboard', '@negative', '@empty-state'] },
    async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await expect(dashboard.predictedScoreHeading).toBeVisible();
      await expect(page.getByText(/Jawab minimal 3 soal misi di tiap subtes/)).toBeVisible();
    }
  );

  test(
    'TC-DASH-27: Dashboard load does not raise uncaught JavaScript errors',
    { tag: ['@dashboard', '@negative', '@runtime'] },
    async ({ page }) => {
      const runtimeErrors: string[] = [];
      page.on('pageerror', error => runtimeErrors.push(error.message));
      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('heading', { name: /Halo,/ })).toBeVisible();
      expect(runtimeErrors).toEqual([]);
    }
  );

  test(
    'TC-DASH-30: Dashboard remains usable on a 375px mobile viewport without horizontal overflow',
    { tag: ['@dashboard', '@negative', '@responsive'] },
    async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      const hasNoHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth <= document.documentElement.clientWidth
      );
      expect(hasNoHorizontalOverflow).toBe(true);
    }
  );
});

test.describe('Dashboard Feature - Unauthenticated Negative Test Cases', () => {
  test.use({ storageState: EMPTY_STORAGE_STATE });

  test(
    'TC-DASH-28: Guest is redirected from the dashboard to sign-in with its return path',
    { tag: ['@dashboard', '@negative', '@auth', '@guard'] },
    async ({ page }) => {
      await page.goto('/beranda', { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=%2Fberanda$/);
      await expect(page.getByRole('heading', { name: 'Masuk ke akunmu' })).toBeVisible();
    }
  );

  test(
    'TC-DASH-29: Guest cannot see personalized dashboard content or mission actions',
    { tag: ['@dashboard', '@negative', '@auth', '@guard'] },
    async ({ page }) => {
      await page.goto('/beranda', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('heading', { name: 'Masuk ke akunmu' })).toBeVisible();
      await expect(page.getByRole('heading', { name: /Halo,/ })).toHaveCount(0);
      await expect(page.getByRole('button', { name: 'Mulai misi' })).toHaveCount(0);
    }
  );
});
