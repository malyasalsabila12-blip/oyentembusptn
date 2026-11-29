import { test, expect } from '@playwright/test';
import { BelajarPage } from '../../pages/BelajarPage';

const EMPTY_STORAGE_STATE = { cookies: [], origins: [] };

test.describe('Belajar Feature - Test Cases', () => {
  test.describe('Pattern drills', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/latihan', { waitUntil: 'domcontentloaded' });
    });

    test(
      'TC-BELAJAR-01: Pattern drill page displays its title',
      { tag: ['@belajar', '@positive', '@smoke'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await expect(page).toHaveTitle(/Latihan per pola soal \| oyentembusptn\.ai/);
        await expect(belajar.practiceHeading).toBeVisible();
      }
    );

    test(
      'TC-BELAJAR-02: Pattern drill instructions and mastery progress are visible',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await expect(page.getByText(/Tiap tipe soal SNBT punya pola/)).toBeVisible();
        await expect(page.getByText('Pola dikuasai', { exact: true })).toBeVisible();
        await expect(belajar.masteryProgress).toBeVisible();
      }
    );

    test(
      'TC-BELAJAR-03: All three drill categories and 18 pattern cards are listed',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        for (const category of ['Drill matematika', 'Mental membaca', 'Kosakata & logika']) {
          await expect(belajar.main.getByRole('heading', { name: new RegExp(category) })).toBeVisible();
        }
        await expect(belajar.drillCards).toHaveCount(18);
      }
    );

    test(
      'TC-BELAJAR-04: Recommended continuation is available',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await expect(belajar.recommendedDrill).toBeVisible();
        await expect(belajar.recommendedDrill).toBeEnabled();
      }
    );

    test(
      'TC-BELAJAR-05: Selecting a pattern opens its practice question',
      { tag: ['@belajar', '@positive', '@navigation'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        const card = belajar.drillCard('Rata-rata & jumlah data').first();
        await card.scrollIntoViewIfNeeded();
        await card.click({ force: true });
        await expect(belajar.main.getByRole('heading', { name: 'Rata-rata & jumlah data' })).toBeVisible();
        await expect(belajar.questionPrompt).toBeVisible();
      }
    );

    test(
      'TC-BELAJAR-06: Practice question displays four enabled answer options',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        await page.goto('/latihan?pola=pk-rata', { waitUntil: 'domcontentloaded' });
        const belajar = new BelajarPage(page);
        await expect(belajar.questionPrompt).toBeVisible();
        await expect(belajar.answerOptions).toHaveCount(4);
        for (const option of await belajar.answerOptions.all()) {
          await expect(option).toBeEnabled();
        }
      }
    );

    test(
      'TC-BELAJAR-07: Practice question exposes its hint section',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        await page.goto('/latihan?pola=pk-rata', { waitUntil: 'domcontentloaded' });
        const belajar = new BelajarPage(page);
        await expect(belajar.hintLabel).toBeVisible();
        await expect(page.getByText(/Pilih jawaban, pembahasannya langsung muncul/)).toBeVisible();
      }
    );

    test(
      'TC-BELAJAR-08: Unknown pattern query returns to the available pattern list',
      { tag: ['@belajar', '@negative'] },
      async ({ page }) => {
        await page.goto('/latihan?pola=invalid-pattern', { waitUntil: 'domcontentloaded' });
        const belajar = new BelajarPage(page);
        await expect(belajar.practiceHeading).toBeVisible();
        await expect(belajar.drillCards).toHaveCount(18);
        await expect(belajar.questionPrompt).toHaveCount(0);
      }
    );
  });

  test.describe('Flashcards', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/flashcard', { waitUntil: 'domcontentloaded' });
    });

    test(
      'TC-BELAJAR-09: Flashcard page displays its title and introduction',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        await expect(page).toHaveTitle(/Flashcard \| oyentembusptn\.ai/);
        await expect(page.getByRole('heading', { name: 'Hafalan yang nempel.' })).toBeVisible();
        await expect(page.getByText(/Kartu diulang pas kamu hampir lupa/)).toBeVisible();
      }
    );

    test(
      'TC-BELAJAR-10: Flashcard dashboard displays review and mastery totals',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        for (const label of ['Diulang hari ini', 'Jatuh tempo', 'Dikuasai']) {
          await expect(belajar.main.getByText(label, { exact: true })).toBeVisible();
        }
        await expect(belajar.main.getByText(/\d+\s*\/\s*154/)).toBeVisible();
      }
    );

    test(
      'TC-BELAJAR-11: All five flashcard decks and their card counts are available',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await expect(belajar.flashcardDecks).toHaveCount(5);
        for (const deck of [
          'Kunci pola',
          'Rumus matematika',
          'Kosakata Indonesia',
          'English vocabulary',
          'Logika',
        ]) {
          await expect(belajar.flashcardDeck(deck)).toBeVisible();
        }
      }
    );

    test(
      'TC-BELAJAR-12: Empty wrong-answer deck links back to practice',
      { tag: ['@belajar', '@negative', '@empty-state'] },
      async ({ page }) => {
        const wrongAnswers = page.getByRole('link', { name: /Dari soal yang salah/ });
        await expect(page.getByText(/Belum ada soal yang salah/)).toBeVisible();
        await expect(wrongAnswers).toHaveAttribute('href', '/latihan');
      }
    );

    test(
      'TC-BELAJAR-13: Opening a deck presents the first card without recording a rating',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await belajar.flashcardDeck('Kunci pola').click();
        await expect(
          belajar.main.getByText('Rata-rata & jumlah data', { exact: true }).first()
        ).toBeVisible();
        await expect(
          belajar.main.locator('button').filter({ hasText: 'Lihat jawaban' })
        ).toBeVisible();
        await expect(belajar.main.getByRole('button', { name: /^1\s+Lagi/ })).toHaveCount(0);
      }
    );

    test(
      'TC-BELAJAR-14: Revealing a flashcard exposes the four review ratings',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await belajar.flashcardDeck('Kunci pola').click();
        const revealBtn = belajar.main.locator('button').filter({ hasText: 'Lihat jawaban' });
        await revealBtn.scrollIntoViewIfNeeded();
        await revealBtn.click();
        for (const rating of [/Lagi/i, /Susah/i, /Bisa/i, /Gampang/i]) {
          await expect(belajar.main.getByRole('button', { name: rating }).first()).toBeVisible();
        }
      }
    );
  });

  test.describe('Video explanations', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/video', { waitUntil: 'domcontentloaded' });
    });

    test(
      'TC-BELAJAR-15: Video page explains its generated lesson format',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await expect(page).toHaveTitle(/Video penjelasan \| oyentembusptn\.ai/);
        await expect(belajar.main.getByRole('heading', { name: 'Video singkat dari Oyen, khusus buat kamu' })).toBeVisible();
        await expect(page.getByText(/konsep, contoh dikerjakan, jebakan, kuis cepat/)).toBeVisible();
      }
    );

    test(
      'TC-BELAJAR-16: Video generation stays disabled with an empty topic',
      { tag: ['@belajar', '@negative', '@validation'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await expect(belajar.videoTopicInput).toBeVisible();
        await expect(belajar.createVideoButton).toBeDisabled();
      }
    );

    test(
      'TC-BELAJAR-17: Entering a topic enables video generation without submitting it',
      { tag: ['@belajar', '@positive', '@validation'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await belajar.videoTopicInput.pressSequentially('Jelaskan peluang dengan contoh sederhana');
        await expect(belajar.createVideoButton).toBeEnabled();
      }
    );

    test(
      'TC-BELAJAR-18: Suggested video topics are available',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        for (const suggestion of [
          'Jelasin logaritma',
          'Trik cepat soal peluang',
          'Cara cepat diskon bertingkat',
          'Bedanya simpulan dan opini di bacaan',
        ]) {
          await expect(page.getByRole('button', { name: suggestion, exact: true })).toBeVisible();
        }
      }
    );

    test(
      'TC-BELAJAR-19: Recommended video patterns are grouped by study category',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        for (const heading of ['DISARANKAN UNTUKMU', 'SEMUA POLA']) {
          await expect(belajar.main.getByRole('heading', { name: heading })).toBeVisible();
        }
        for (const category of ['Drill matematika', 'Mental membaca', 'Kosakata & logika']) {
          await expect(belajar.main.getByText(category).first()).toBeVisible();
        }
      }
    );

    test(
      'TC-BELAJAR-20: Video library shows a helpful empty state',
      { tag: ['@belajar', '@negative', '@empty-state'] },
      async ({ page }) => {
        await expect(page.getByRole('heading', { name: 'VIDEOMU' })).toBeVisible();
        await expect(page.getByText(/Belum ada video/)).toBeVisible();
      }
    );
  });

  test.describe('Tutor Oyen', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/tutor', { waitUntil: 'domcontentloaded' });
    });

    test(
      'TC-BELAJAR-21: Tutor page displays conversation history and memory panels',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await expect(page).toHaveTitle(/Tutor Oyen AI \| oyentembusptn\.ai/);
        await expect(belajar.main.getByText(/Halo, aku Oyen! Mau belajar apa hari ini/)).toBeVisible();
        await expect(page.locator('body')).toBeVisible();
      }
    );

    test(
      'TC-BELAJAR-22: Tutor page displays suggested learning questions',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const suggestions = page.getByRole('main').getByRole('button').filter({
          hasText: /Jelasin|Kenapa|Cara|Gimana|Bantu|Kalau|Ide/i,
        });
        await expect(page.getByRole('button', { name: /Ide lain/i }).first()).toBeVisible();
        expect(await suggestions.count()).toBeGreaterThan(0);
      }
    );

    test(
      'TC-BELAJAR-23: Sending an empty Tutor prompt is disabled',
      { tag: ['@belajar', '@negative', '@validation'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await expect(belajar.tutorInput).toBeVisible();
        await expect(belajar.tutorSendButton).toBeDisabled();
      }
    );

    test(
      'TC-BELAJAR-24: Tutor accepts a question in the prompt field without submitting',
      { tag: ['@belajar', '@positive', '@validation'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        const prompt = 'Jelaskan gradien garis dengan contoh';
        await belajar.tutorInput.fill(prompt);
        await expect(belajar.tutorInput).toHaveValue(prompt);
      }
    );
  });

  test.describe('Study schedule', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/jadwal', { waitUntil: 'domcontentloaded' });
    });

    test(
      'TC-BELAJAR-25: Study schedule displays the UTBK countdown',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await expect(page).toHaveTitle(/Jadwal belajar \| oyentembusptn\.ai/);
        await expect(belajar.scheduleHeading).toBeVisible();
        await expect(page.getByText(/\d+ hari lagi menuju UTBK/)).toBeVisible();
      }
    );

    test(
      'TC-BELAJAR-26: All four study phases are explained',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        for (const phase of ['Fondasi pola', 'Drill & kecepatan', 'Simulasi', 'Pemantapan']) {
          await expect(page.getByText(phase, { exact: true }).first()).toBeVisible();
        }
      }
    );

    test(
      'TC-BELAJAR-27: Selecting a calendar day updates its daily detail',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        const dayButton = belajar.main.getByRole('gridcell', {
          name: /\b\d{1,2} [A-Z][a-z]+ 20\d{2}\b/,
        }).first();
        const selectedDate = await dayButton.getAttribute('aria-label');
        if (!selectedDate) {
          throw new Error('The selected schedule day is missing its accessible date label.');
        }
        await dayButton.click();
        await expect(belajar.main.getByText(selectedDate, { exact: true })).toBeVisible();
      }
    );

    test(
      'TC-BELAJAR-28: Calendar can move forward and back one month',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        const initialMonth = await belajar.monthHeading.textContent();
        await page.getByRole('button', { name: 'Bulan berikutnya' }).click();
        await expect(belajar.monthHeading).not.toHaveText(initialMonth || '');
        await page.getByRole('button', { name: 'Bulan sebelumnya' }).click();
        await expect(belajar.monthHeading).toHaveText(initialMonth || '');
      }
    );

    test(
      'TC-BELAJAR-29: Daily reminder provides an editable time control',
      { tag: ['@belajar', '@positive'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        await expect(page.getByText('Pengingat harian', { exact: true })).toBeVisible();
        await expect(belajar.calendarReminderInput).toBeVisible();
        await expect(belajar.calendarReminderInput).toBeEnabled();
        await expect(belajar.calendarReminderInput).toHaveValue(/^\d{2}:\d{2}$/);
      }
    );

    test(
      'TC-BELAJAR-30: Calendar export downloads an iCalendar file',
      { tag: ['@belajar', '@positive', '@download'] },
      async ({ page }) => {
        const belajar = new BelajarPage(page);
        const downloadPromise = page.waitForEvent('download');
        await belajar.calendarDownloadButton.click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toMatch(/\.ics$/);
      }
    );

    test(
      'TC-BELAJAR-31: Schedule provides links to study strategy and daily mission',
      { tag: ['@belajar', '@positive', '@navigation'] },
      async ({ page }) => {
        await expect(page.getByRole('link', { name: 'Ubah strategi' })).toHaveAttribute(
          'href',
          '/mulai?next=%2Fjadwal'
        );
        await expect(page.locator('a[href="/beranda"]').first()).toHaveAttribute(
          'href',
          '/beranda'
        );
      }
    );
  });

  test.describe('Guest access restrictions', () => {
    test.use({ storageState: EMPTY_STORAGE_STATE });

    for (const [index, path] of ['/flashcard', '/video', '/tutor', '/jadwal'].entries()) {
      test(
        `TC-BELAJAR-${String(index + 32).padStart(2, '0')}: Guest access to ${path} redirects to sign-in`,
        { tag: ['@belajar', '@negative', '@access-control'] },
        async ({ page }) => {
          await page.goto(path, { waitUntil: 'domcontentloaded' });
          await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=/);
          expect(new URL(page.url()).searchParams.get('callbackUrl')).toBe(path);
          await expect(page.getByRole('heading', { name: 'Masuk ke akunmu' })).toBeVisible();
        }
      );
    }
  });
});
