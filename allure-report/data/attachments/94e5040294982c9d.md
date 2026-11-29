# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\belajar.spec.ts >> Belajar Feature - Test Cases >> Study schedule >> TC-BELAJAR-31: Schedule provides links to study strategy and daily mission
- Location: tests\e2e\belajar.spec.ts:395:5

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: getByRole('link', { name: 'Kerjakan misi' })
Expected: "/beranda"
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toHaveAttribute" getByRole('link', { name: 'Kerjakan misi' }) with timeout 10000ms
  - waiting for getByRole('link', { name: 'Kerjakan misi' })

```

```yaml
- banner:
  - navigation "Utama":
    - link "Beranda":
      - /url: /beranda
      - text: oyentembusptn.ai
    - link "Beranda":
      - /url: /beranda
    - link "Tutor Oyen":
      - /url: /tutor
    - link "Tryout":
      - /url: /tryout/events
    - button "Belajar"
    - link "Premium":
      - /url: /pricing
    - button "Mode gelap"
    - link "Download":
      - /url: /unduh
    - button "Akun Malya Salsabila"
- main:
  - paragraph: Jadwal belajar
  - heading "Sampai UTBK, hari demi hari" [level=1]
  - paragraph: 143 hari lagi menuju UTBK 21 April 2027 (perkiraan, cek jadwal resmi SNPMB).
  - link "Ubah strategi":
    - /url: /mulai?next=%2Fjadwal
  - region "Fase belajar":
    - paragraph: Fondasi pola
    - paragraph: 29 Nov – 21 Des
    - paragraph: Drill & kecepatan
    - paragraph: 22 Des – 19 Feb
    - paragraph: Simulasi
    - paragraph: 20 Feb – 30 Mar
    - paragraph: Pemantapan
    - paragraph: 31 Mar – 21 Apr
    - paragraph: "Sekarang: Fondasi pola. Kenali tiap tipe soal dan pola penyelesaiannya. Belum perlu ngebut."
  - region "Kalender":
    - heading "November 2026" [level=2]
    - button "Bulan sebelumnya" [disabled]
    - button "Bulan berikutnya"
    - grid "November 2026":
      - row "Sen Sel Rab Kam Jum Sab Min":
        - columnheader "Sen"
        - columnheader "Sel"
        - columnheader "Rab"
        - columnheader "Kam"
        - columnheader "Jum"
        - columnheader "Sab"
        - columnheader "Min"
      - row "Minggu, 1 November 2026":
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell "Minggu, 1 November 2026": "1"
      - row "Senin, 2 November 2026 Selasa, 3 November 2026 Rabu, 4 November 2026 Kamis, 5 November 2026 Jumat, 6 November 2026 Sabtu, 7 November 2026 Minggu, 8 November 2026":
        - gridcell "Senin, 2 November 2026": "2"
        - gridcell "Selasa, 3 November 2026": "3"
        - gridcell "Rabu, 4 November 2026": "4"
        - gridcell "Kamis, 5 November 2026": "5"
        - gridcell "Jumat, 6 November 2026": "6"
        - gridcell "Sabtu, 7 November 2026": "7"
        - gridcell "Minggu, 8 November 2026": "8"
      - row "Senin, 9 November 2026 Selasa, 10 November 2026 Rabu, 11 November 2026 Kamis, 12 November 2026 Jumat, 13 November 2026 Sabtu, 14 November 2026 Minggu, 15 November 2026":
        - gridcell "Senin, 9 November 2026": "9"
        - gridcell "Selasa, 10 November 2026": "10"
        - gridcell "Rabu, 11 November 2026": "11"
        - gridcell "Kamis, 12 November 2026": "12"
        - gridcell "Jumat, 13 November 2026": "13"
        - gridcell "Sabtu, 14 November 2026": "14"
        - gridcell "Minggu, 15 November 2026": "15"
      - row "Senin, 16 November 2026 Selasa, 17 November 2026 Rabu, 18 November 2026 Kamis, 19 November 2026 Jumat, 20 November 2026 Sabtu, 21 November 2026 Minggu, 22 November 2026":
        - gridcell "Senin, 16 November 2026": "16"
        - gridcell "Selasa, 17 November 2026": "17"
        - gridcell "Rabu, 18 November 2026": "18"
        - gridcell "Kamis, 19 November 2026": "19"
        - gridcell "Jumat, 20 November 2026": "20"
        - gridcell "Sabtu, 21 November 2026": "21"
        - gridcell "Minggu, 22 November 2026": "22"
      - row "Senin, 23 November 2026 Selasa, 24 November 2026 Rabu, 25 November 2026 Kamis, 26 November 2026 Jumat, 27 November 2026 Sabtu, 28 November 2026 Minggu, 29 November 2026, Ulang & istirahat":
        - gridcell "Senin, 23 November 2026": "23"
        - gridcell "Selasa, 24 November 2026": "24"
        - gridcell "Rabu, 25 November 2026": "25"
        - gridcell "Kamis, 26 November 2026": "26"
        - gridcell "Jumat, 27 November 2026": "27"
        - gridcell "Sabtu, 28 November 2026": "28"
        - gridcell "Minggu, 29 November 2026, Ulang & istirahat" [selected]: 29 Ulang
      - row "Senin, 30 November 2026, Misi harian · 10 soal":
        - gridcell "Senin, 30 November 2026, Misi harian · 10 soal": 30 Misi
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
    - paragraph: Misi Tryout Ulang Ringan UTBK soal dikerjakan
  - region "Rencana hari terpilih":
    - paragraph: Minggu, 29 November 2026
    - paragraph: Fase Fondasi pola · 143 hari sebelum UTBK
    - paragraph: Ulang & istirahat
    - list:
      - listitem: "- Kerjakan lagi soal di daftar Ulang sampai benar."
      - listitem: "- Sisanya istirahat. Otak juga perlu menyimpan pola."
    - link "Buka daftar Ulang":
      - /url: /beranda
  - region "Pengingat harian":
    - heading "Pengingat harian" [level=2]
    - paragraph: Masukkan jadwal ini ke kalender HP (Google Calendar, iPhone, Outlook), lengkap dengan alarm tiap hari sampai UTBK.
    - text: Jam belajar
    - textbox "Jam belajar": 19:00
    - button "Unduh (.ics)"
- contentinfo:
  - link "oyentembusptn.ai":
    - /url: /
  - paragraph:
    - strong: OYEN
    - text: ": Optimalkan Yang Engkau Niatkan, tembus PTN. Tryout tiap minggu, pembahasan yang bisa diputar ulang, dan skor yang dijelaskan cara hitungnya."
  - link "Instagram":
    - /url: https://www.instagram.com/oyentembusptn
  - link "TikTok":
    - /url: https://www.tiktok.com/@oyentembusptn
  - link "X":
    - /url: https://x.com/oyentembusptn
  - navigation "Produk":
    - paragraph: Produk
    - link "Tryout mingguan":
      - /url: /tryout/events
    - link "Video penjelasan":
      - /url: /#video
    - link "Harga":
      - /url: /pricing
    - link "Mulai gratis":
      - /url: /daftar
    - link "Masuk":
      - /url: /auth/signin
  - navigation "Yang diujikan":
    - paragraph: Yang diujikan
    - link "Penalaran":
      - /url: /materi/penalaran
    - link "Matematika & kuantitatif":
      - /url: /materi/kuantitatif
    - link "Literasi Indonesia":
      - /url: /materi/literasi-indonesia
    - link "Literasi Inggris":
      - /url: /materi/literasi-inggris
    - link "TKA":
      - /url: /materi/tka
  - navigation "Transparansi":
    - paragraph: Transparansi
    - link "Cara skor dihitung":
      - /url: /tryout/events#cara-hitung
    - link "Siapa penulis soal":
      - /url: /tentang#penulis
    - link "Laporkan soal keliru":
      - /url: /bantuan
  - navigation "Legal":
    - paragraph: Legal
    - link "Kebijakan privasi":
      - /url: /privacy
    - link "Syarat layanan":
      - /url: /syarat
    - link "Pengembalian dana":
      - /url: /pricing#faq
  - paragraph: © 2026 oyentembusptn.ai
  - paragraph: Dibuat oleh alumni Fasilkom UI
- alert
```

# Test source

```ts
  303 |     test(
  304 |       'TC-BELAJAR-24: Tutor accepts a question in the prompt field without submitting',
  305 |       { tag: ['@belajar', '@positive', '@validation'] },
  306 |       async ({ page }) => {
  307 |         const belajar = new BelajarPage(page);
  308 |         const prompt = 'Jelaskan gradien garis dengan contoh';
  309 |         await belajar.tutorInput.fill(prompt);
  310 |         await expect(belajar.tutorInput).toHaveValue(prompt);
  311 |       }
  312 |     );
  313 |   });
  314 | 
  315 |   test.describe('Study schedule', () => {
  316 |     test.beforeEach(async ({ page }) => {
  317 |       await page.goto('/jadwal', { waitUntil: 'domcontentloaded' });
  318 |     });
  319 | 
  320 |     test(
  321 |       'TC-BELAJAR-25: Study schedule displays the UTBK countdown',
  322 |       { tag: ['@belajar', '@positive'] },
  323 |       async ({ page }) => {
  324 |         const belajar = new BelajarPage(page);
  325 |         await expect(page).toHaveTitle(/Jadwal belajar \| oyentembusptn\.ai/);
  326 |         await expect(belajar.scheduleHeading).toBeVisible();
  327 |         await expect(page.getByText(/\d+ hari lagi menuju UTBK/)).toBeVisible();
  328 |       }
  329 |     );
  330 | 
  331 |     test(
  332 |       'TC-BELAJAR-26: All four study phases are explained',
  333 |       { tag: ['@belajar', '@positive'] },
  334 |       async ({ page }) => {
  335 |         for (const phase of ['Fondasi pola', 'Drill & kecepatan', 'Simulasi', 'Pemantapan']) {
  336 |           await expect(page.getByText(phase, { exact: true }).first()).toBeVisible();
  337 |         }
  338 |       }
  339 |     );
  340 | 
  341 |     test(
  342 |       'TC-BELAJAR-27: Selecting a calendar day updates its daily detail',
  343 |       { tag: ['@belajar', '@positive'] },
  344 |       async ({ page }) => {
  345 |         const belajar = new BelajarPage(page);
  346 |         const dayButton = belajar.main.getByRole('gridcell', {
  347 |           name: /\b\d{1,2} [A-Z][a-z]+ 20\d{2}\b/,
  348 |         }).first();
  349 |         const selectedDate = await dayButton.getAttribute('aria-label');
  350 |         if (!selectedDate) {
  351 |           throw new Error('The selected schedule day is missing its accessible date label.');
  352 |         }
  353 |         await dayButton.click();
  354 |         await expect(belajar.main.getByText(selectedDate, { exact: true })).toBeVisible();
  355 |       }
  356 |     );
  357 | 
  358 |     test(
  359 |       'TC-BELAJAR-28: Calendar can move forward and back one month',
  360 |       { tag: ['@belajar', '@positive'] },
  361 |       async ({ page }) => {
  362 |         const belajar = new BelajarPage(page);
  363 |         const initialMonth = await belajar.monthHeading.textContent();
  364 |         await page.getByRole('button', { name: 'Bulan berikutnya' }).click();
  365 |         await expect(belajar.monthHeading).not.toHaveText(initialMonth || '');
  366 |         await page.getByRole('button', { name: 'Bulan sebelumnya' }).click();
  367 |         await expect(belajar.monthHeading).toHaveText(initialMonth || '');
  368 |       }
  369 |     );
  370 | 
  371 |     test(
  372 |       'TC-BELAJAR-29: Daily reminder provides an editable time control',
  373 |       { tag: ['@belajar', '@positive'] },
  374 |       async ({ page }) => {
  375 |         const belajar = new BelajarPage(page);
  376 |         await expect(page.getByText('Pengingat harian', { exact: true })).toBeVisible();
  377 |         await expect(belajar.calendarReminderInput).toBeVisible();
  378 |         await expect(belajar.calendarReminderInput).toBeEnabled();
  379 |         await expect(belajar.calendarReminderInput).toHaveValue(/^\d{2}:\d{2}$/);
  380 |       }
  381 |     );
  382 | 
  383 |     test(
  384 |       'TC-BELAJAR-30: Calendar export downloads an iCalendar file',
  385 |       { tag: ['@belajar', '@positive', '@download'] },
  386 |       async ({ page }) => {
  387 |         const belajar = new BelajarPage(page);
  388 |         const downloadPromise = page.waitForEvent('download');
  389 |         await belajar.calendarDownloadButton.click();
  390 |         const download = await downloadPromise;
  391 |         expect(download.suggestedFilename()).toMatch(/\.ics$/);
  392 |       }
  393 |     );
  394 | 
  395 |     test(
  396 |       'TC-BELAJAR-31: Schedule provides links to study strategy and daily mission',
  397 |       { tag: ['@belajar', '@positive', '@navigation'] },
  398 |       async ({ page }) => {
  399 |         await expect(page.getByRole('link', { name: 'Ubah strategi' })).toHaveAttribute(
  400 |           'href',
  401 |           '/mulai?next=%2Fjadwal'
  402 |         );
> 403 |         await expect(page.getByRole('link', { name: 'Kerjakan misi' })).toHaveAttribute(
      |                                                                         ^ Error: expect(locator).toHaveAttribute(expected) failed
  404 |           'href',
  405 |           '/beranda'
  406 |         );
  407 |       }
  408 |     );
  409 |   });
  410 | 
  411 |   test.describe('Guest access restrictions', () => {
  412 |     test.use({ storageState: EMPTY_STORAGE_STATE });
  413 | 
  414 |     for (const [index, path] of ['/flashcard', '/video', '/tutor', '/jadwal'].entries()) {
  415 |       test(
  416 |         `TC-BELAJAR-${String(index + 32).padStart(2, '0')}: Guest access to ${path} redirects to sign-in`,
  417 |         { tag: ['@belajar', '@negative', '@access-control'] },
  418 |         async ({ page }) => {
  419 |           await page.goto(path, { waitUntil: 'domcontentloaded' });
  420 |           await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=/);
  421 |           expect(new URL(page.url()).searchParams.get('callbackUrl')).toBe(path);
  422 |           await expect(page.getByRole('heading', { name: 'Masuk ke akunmu' })).toBeVisible();
  423 |         }
  424 |       );
  425 |     }
  426 |   });
  427 | });
  428 | 
```