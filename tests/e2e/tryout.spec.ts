import { test, expect, Locator, Page } from '@playwright/test';
import { TryoutPage } from '../../pages/TryoutPage';

const EMPTY_STORAGE_STATE = { cookies: [], origins: [] };

async function openActiveTryoutDetails(page: Page, tryout: TryoutPage) {
  const href = await tryout.startTryoutLink.getAttribute('href');
  if (!href) {
    throw new Error('The active tryout link is missing its destination.');
  }

  const actionUrl = new URL(href, page.url());
  const detailPath =
    actionUrl.pathname === '/auth/signin'
      ? actionUrl.searchParams.get('callbackUrl')
      : actionUrl.pathname;

  if (!detailPath || !detailPath.startsWith('/tryout/events/')) {
    throw new Error(`Unexpected active tryout destination: ${href}`);
  }

  await page.goto(detailPath, { waitUntil: 'domcontentloaded' });
  await expect(tryout.eventDetailHeading).toBeVisible();
}

async function getProtectedTargetPath(
  page: Page,
  link: Locator,
  expectedPath: RegExp
): Promise<string> {
  const href = await link.getAttribute('href');
  if (!href) {
    throw new Error('The protected tryout action is missing its destination.');
  }

  const actionUrl = new URL(href, page.url());
  const callbackPath = actionUrl.searchParams.get('callbackUrl');
  if (actionUrl.pathname !== '/auth/signin' || !callbackPath || !expectedPath.test(callbackPath)) {
    throw new Error(`Unexpected protected tryout destination: ${href}`);
  }

  return callbackPath;
}

test.describe('Tryout Feature - Test Cases', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/tryout/events', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Satu tryout baru/ })).toBeVisible();
  });

  test(
    'TC-TRYOUT-01: Authenticated user can open the weekly tryout listing',
    { tag: ['@tryout', '@positive', '@smoke'] },
    async ({ page }) => {
      await expect(page).toHaveURL(/\/tryout\/events$/);
    }
  );

  test(
    'TC-TRYOUT-02: Listing page uses the expected title and introductory heading',
    { tag: ['@tryout', '@positive', '@ui'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await expect(page).toHaveTitle(/Jadwal tryout SNBT/);
      await expect(tryout.listingHeading).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-03: Listing explains that weekly tryouts are free and can be revisited',
    { tag: ['@tryout', '@positive'] },
    async ({ page }) => {
      await expect(page.getByText(/Pilih yang sedang dibuka, kerjakan sekali duduk/)).toBeVisible();
      await expect(page.getByText(/Tryout yang sudah lewat tetap bisa dipakai latihan/)).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-04: All supported tryout category filters are available',
    { tag: ['@tryout', '@positive', '@filter'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      for (const category of ['Semua', 'SNBT', 'TKA', 'SIMAK UI', 'UM UGM']) {
        await expect(tryout.categoryFilter(category)).toBeVisible();
        await expect(tryout.categoryFilter(category)).toBeEnabled();
      }
    }
  );

  test(
    'TC-TRYOUT-05: Currently open weekly tryout is identified in the listing',
    { tag: ['@tryout', '@positive'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await expect(tryout.activeStatus).toBeVisible();
      await expect(tryout.activeTryoutHeading).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-06: Active tryout shows its schedule and participant capacity',
    { tag: ['@tryout', '@positive'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await expect(tryout.activeEventCard.getByText(/\d{1,2} \w+ – \d{1,2} \w+/)).toBeVisible();
      await expect(
        tryout.activeEventCard.getByText(/[\d.,]+ peserta dari [\d.,]+ kursi/)
      ).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-07: Start action keeps navigation scoped to the active tryout',
    { tag: ['@tryout', '@positive', '@navigation'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await expect(tryout.startTryoutLink).toHaveAttribute(
        'href',
        /^\/auth\/signin\?callbackUrl=%2Ftryout%2Fevents%2F/
      );
    }
  );

  test(
    'TC-TRYOUT-08: Selecting SNBT displays SNBT tryout results',
    { tag: ['@tryout', '@positive', '@filter'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await tryout.categoryFilter('SNBT').click();
      await expect(tryout.activeTryoutHeading).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-09: Selecting TKA scopes the archive and avoids a false open-event action',
    { tag: ['@tryout', '@negative', '@filter', '@empty-state'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await tryout.categoryFilter('TKA').click();
      await expect(
        tryout.main.getByText(/Tryout Mingguan TKA #\d+/).first()
      ).toBeVisible();
      await expect(tryout.archiveHeading).toBeVisible();

      if (await tryout.emptyCategoryNotice.isVisible()) {
        await expect(tryout.startTryoutLink).toHaveCount(0);
      }
    }
  );

  test(
    'TC-TRYOUT-10: Selecting All restores the open weekly event',
    { tag: ['@tryout', '@positive', '@filter'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await tryout.categoryFilter('TKA').click();
      await tryout.categoryFilter('Semua').click();
      await expect(tryout.activeStatus).toBeVisible();
      await expect(tryout.activeTryoutHeading).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-11: Archive section displays past tryout entries and actions',
    { tag: ['@tryout', '@positive'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await expect(tryout.archiveHeading).toBeVisible();
      expect(await tryout.archiveEventTitles.count()).toBeGreaterThan(1);
      await expect(tryout.archiveActionLinks.first()).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-12: Show-more control expands the archive and disappears when complete',
    { tag: ['@tryout', '@positive', '@negative', '@pagination'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      const initialCount = await tryout.archiveEventTitles.count();
      await expect(tryout.showMoreArchiveButton).toBeVisible();
      await tryout.showMoreArchiveButton.click();
      await expect
        .poll(async () => tryout.archiveEventTitles.count())
        .toBeGreaterThan(initialCount);
      await expect(tryout.showMoreArchiveButton).toHaveCount(0);
    }
  );

  test(
    'TC-TRYOUT-13: Active tryout details can be opened from its event destination',
    { tag: ['@tryout', '@positive', '@navigation'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await openActiveTryoutDetails(page, tryout);
      await expect(tryout.eventDetailHeading).toContainText('Tryout Mingguan SNBT');
    }
  );

  test(
    'TC-TRYOUT-14: Event detail shows the total questions and duration',
    { tag: ['@tryout', '@positive'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await openActiveTryoutDetails(page, tryout);
      await expect(page.getByText('160', { exact: true })).toBeVisible();
      await expect(page.getByText('3 jam 15 menit', { exact: true })).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-15: Event schedule contains all seven subtests',
    { tag: ['@tryout', '@positive'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await openActiveTryoutDetails(page, tryout);
      await expect(tryout.eventScheduleRows).toHaveCount(7);
      await expect(tryout.eventScheduleRows.first()).toContainText('Penalaran Umum');
      await expect(tryout.eventScheduleRows.last()).toContainText('Penalaran Matematika');
    }
  );

  test(
    'TC-TRYOUT-16: Event detail explains timers and closed-subtest behavior',
    { tag: ['@tryout', '@positive'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await openActiveTryoutDetails(page, tryout);
      await expect(tryout.timerRules).toBeVisible();
      await expect(page.getByText(/Subtes yang sudah ditutup tidak bisa dibuka lagi/)).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-17: Event detail provides a route back to the tryout listing',
    { tag: ['@tryout', '@positive', '@navigation'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await openActiveTryoutDetails(page, tryout);
      await expect(tryout.eventDetailBackLink).toHaveAttribute('href', '/tryout/events');
      await tryout.eventDetailBackLink.click();
      await expect(page).toHaveURL(/\/tryout\/events$/);
      await expect(tryout.listingHeading).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-18: Listing explains the three steps for taking a tryout',
    { tag: ['@tryout', '@positive'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await expect(tryout.stepsHeading).toBeVisible();
      for (const step of ['Buat akun', 'Kerjakan saat jadwal buka', 'Baca hasilnya, bukan cuma angkanya']) {
        await expect(page.getByText(step, { exact: true })).toBeVisible();
      }
    }
  );

  test(
    'TC-TRYOUT-19: Listing describes the 160-question seven-part exam format',
    { tag: ['@tryout', '@positive'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await expect(tryout.formatHeading).toBeVisible();
      for (const subject of [
        'Penalaran Umum',
        'Pengetahuan & Pemahaman Umum',
        'Pemahaman Bacaan & Menulis',
        'Pengetahuan Kuantitatif',
        'Bahasa Indonesia',
        'Bahasa Inggris',
        'Penalaran Matematika',
      ]) {
        await expect(page.getByText(subject, { exact: true })).toBeVisible();
      }
    }
  );

  test(
    'TC-TRYOUT-20: Score explanation describes IRT and its scoring factors',
    { tag: ['@tryout', '@positive'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await expect(tryout.scoreHeading).toBeVisible();
      await expect(page.getByText(/Item Response Theory \(IRT\)/)).toBeVisible();
      await expect(page.getByText('Bobot tiap soal beda', { exact: true })).toBeVisible();
      await expect(page.getByText('Menebak tidak membantu', { exact: true })).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-21: FAQ displays the available tryout questions',
    { tag: ['@tryout', '@positive', '@faq'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await expect(tryout.faqHeading).toBeVisible();
      await expect(tryout.faqItems).toHaveCount(5);
      await expect(tryout.faqItems.first().locator('summary')).toContainText(
        'Berapa biaya ikut tryout?'
      );
    }
  );

  test(
    'TC-TRYOUT-22: FAQ expands the answer about tryout fees',
    { tag: ['@tryout', '@positive', '@faq'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await expect(tryout.faqHeading).toBeVisible();
      const feeQuestion = tryout.faqItems.first();
      await feeQuestion.locator('summary').click();
      await expect(feeQuestion).toHaveJSProperty('open', true);
      await expect(feeQuestion.getByText(/Tryout mingguan gratis/)).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-23: Unknown event identifier shows the not-available fallback',
    { tag: ['@tryout', '@negative', '@routing'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await page.goto('/tryout/events/not-a-valid-event-id', {
        waitUntil: 'domcontentloaded',
      });
      await expect(tryout.notFoundHeading).toBeVisible();
      await expect(tryout.notFoundEventsLink).toHaveAttribute('href', '/tryout/events');
    }
  );
});

test.describe('Tryout Feature - Guest Access Negative Test Case', () => {
  test.use({ storageState: EMPTY_STORAGE_STATE });

  test(
    'TC-TRYOUT-24: Guest can browse the public weekly tryout listing',
    { tag: ['@tryout', '@positive', '@auth'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await page.goto('/tryout/events', { waitUntil: 'domcontentloaded' });
      await expect(tryout.listingHeading).toBeVisible();
      await expect(tryout.startTryoutLink).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-25: Guest must sign in before starting the active tryout',
    { tag: ['@tryout', '@negative', '@auth', '@guard'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await page.goto('/tryout/events', { waitUntil: 'domcontentloaded' });
      await expect(tryout.listingHeading).toBeVisible();
      await tryout.startTryoutLink.click();
      await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=%2Ftryout%2Fevents%2F/);
      await expect(page.getByRole('heading', { name: 'Masuk ke akunmu' })).toBeVisible();
    }
  );
});

test.describe('Tryout Feature - Additional Negative Test Cases', () => {
  test(
    'TC-TRYOUT-26: SIMAK UI empty state does not expose a start action',
    { tag: ['@tryout', '@negative', '@filter', '@empty-state'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await page.goto('/tryout/events', { waitUntil: 'domcontentloaded' });
      await expect(tryout.listingHeading).toBeVisible();
      await tryout.categoryFilter('SIMAK UI').click();
      await expect(tryout.emptyCategoryNotice).toBeVisible();
      await expect(tryout.startTryoutLink).toHaveCount(0);
      await expect(tryout.archiveActionLinks.first()).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-27: UM UGM empty state does not expose a start action',
    { tag: ['@tryout', '@negative', '@filter', '@empty-state'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await page.goto('/tryout/events', { waitUntil: 'domcontentloaded' });
      await expect(tryout.listingHeading).toBeVisible();
      await tryout.categoryFilter('UM UGM').click();
      await expect(tryout.emptyCategoryNotice).toBeVisible();
      await expect(tryout.startTryoutLink).toHaveCount(0);
      await expect(tryout.archiveActionLinks.first()).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-28: Unsupported category query does not break or hide the default listing',
    { tag: ['@tryout', '@negative', '@input-validation'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await page.goto('/tryout/events?category=not-real', {
        waitUntil: 'domcontentloaded',
      });
      await expect(tryout.listingHeading).toBeVisible();
      await expect(tryout.activeStatus).toBeVisible();
      await expect(tryout.activeTryoutHeading).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-29: Negative page query does not hide valid tryout results',
    { tag: ['@tryout', '@negative', '@input-validation'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await page.goto('/tryout/events?page=-1', { waitUntil: 'domcontentloaded' });
      await expect(tryout.listingHeading).toBeVisible();
      await expect(tryout.activeStatus).toBeVisible();
      await expect(tryout.activeTryoutHeading).toBeVisible();
    }
  );
});

test.describe('Tryout Feature - Guest Negative Test Cases', () => {
  test.use({ storageState: EMPTY_STORAGE_STATE });

  test.beforeEach(async ({ page }) => {
    await page.goto('/tryout/events', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Satu tryout baru/ })).toBeVisible();
  });

  test(
    'TC-TRYOUT-30: Guest cannot replay an archived tryout without signing in',
    { tag: ['@tryout', '@negative', '@auth', '@guard'] },
    async ({ page }) => {
      const replayLink = page.getByRole('link', { name: 'Kerjakan ulang' }).first();
      await expect(replayLink).toHaveAttribute(
        'href',
        /^\/auth\/signin\?callbackUrl=%2Ftryout%2Fevents%2F/
      );
      await replayLink.click();
      await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=%2Ftryout%2Fevents%2F/);
      await expect(page.getByRole('heading', { name: 'Masuk ke akunmu' })).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-31: Guest cannot open an archived tryout result without signing in',
    { tag: ['@tryout', '@negative', '@auth', '@guard'] },
    async ({ page }) => {
      const resultLink = page.getByRole('link', { name: 'Lihat hasil' }).first();
      await expect(resultLink).toHaveAttribute(
        'href',
        /^\/auth\/signin\?callbackUrl=%2Ftryout%2F/
      );
      await resultLink.click();
      await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=%2Ftryout%2F/);
      await expect(page.getByRole('heading', { name: 'Masuk ke akunmu' })).toBeVisible();
    }
  );

  test(
    'TC-TRYOUT-32: Direct navigation cannot bypass sign-in for an archived tryout',
    { tag: ['@tryout', '@negative', '@auth', '@guard'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      const targetPath = await getProtectedTargetPath(
        page,
        page.getByRole('link', { name: 'Kerjakan ulang' }).first(),
        /^\/tryout\/events\//
      );
      await page.goto(targetPath, { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=%2Ftryout%2Fevents%2F/);
      await expect(page.getByRole('heading', { name: 'Masuk ke akunmu' })).toBeVisible();
      await expect(tryout.eventDetailHeading).toHaveCount(0);
    }
  );

  test(
    'TC-TRYOUT-33: Direct navigation cannot bypass sign-in for archived results',
    { tag: ['@tryout', '@negative', '@auth', '@guard'] },
    async ({ page }) => {
      const targetPath = await getProtectedTargetPath(
        page,
        page.getByRole('link', { name: 'Lihat hasil' }).first(),
        /^\/tryout\/[^/]+\/hasil$/
      );
      await page.goto(targetPath, { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=%2Ftryout%2F/);
      await expect(page.getByRole('heading', { name: 'Masuk ke akunmu' })).toBeVisible();
    }
  );
});

test.describe('Tryout Feature - Invalid Route Negative Test Cases', () => {
  test(
    'TC-TRYOUT-34: Invalid event identifier with an attempt query shows the fallback',
    { tag: ['@tryout', '@negative', '@routing'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await page.goto('/tryout/events/not-a-valid-event-id?attempt=true', {
        waitUntil: 'domcontentloaded',
      });
      await expect(tryout.notFoundHeading).toBeVisible();
      await expect(tryout.notFoundEventsLink).toHaveAttribute('href', '/tryout/events');
    }
  );

  test(
    'TC-TRYOUT-35: Invalid historical result identifier shows the fallback',
    { tag: ['@tryout', '@negative', '@routing'] },
    async ({ page }) => {
      const tryout = new TryoutPage(page);
      await page.goto('/tryout/not-a-valid-result-id/hasil', {
        waitUntil: 'domcontentloaded',
      });
      await expect(tryout.notFoundHeading).toBeVisible();
      await expect(tryout.notFoundEventsLink).toHaveAttribute('href', '/tryout/events');
    }
  );
});
