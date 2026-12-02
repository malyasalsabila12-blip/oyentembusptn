# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\belajar.spec.ts >> Belajar Feature - Test Cases >> Study schedule >> TC-BELAJAR-27: Selecting a calendar day updates its daily detail
- Location: tests\e2e\belajar.spec.ts:344:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('main').getByText('Selasa, 1 Desember 2026, Misi harian · 10 soal', { exact: true })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('main').getByText('Selasa, 1 Desember 2026, Misi harian · 10 soal', { exact: true }) with timeout 10000ms
  - waiting for getByRole('main').getByText('Selasa, 1 Desember 2026, Misi harian · 10 soal', { exact: true })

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
  - paragraph: 141 hari lagi menuju UTBK 21 April 2027 (perkiraan, cek jadwal resmi SNPMB).
  - link "Ubah strategi":
    - /url: /mulai?next=%2Fjadwal
  - region "Fase belajar":
    - paragraph: Fondasi pola
    - paragraph: 1 Des – 21 Des
    - paragraph: Drill & kecepatan
    - paragraph: 22 Des – 19 Feb
    - paragraph: Simulasi
    - paragraph: 20 Feb – 30 Mar
    - paragraph: Pemantapan
    - paragraph: 31 Mar – 21 Apr
    - paragraph: "Sekarang: Fondasi pola. Kenali tiap tipe soal dan pola penyelesaiannya. Belum perlu ngebut."
  - region "Kalender":
    - heading "Desember 2026" [level=2]
    - button "Bulan sebelumnya"
    - button "Bulan berikutnya"
    - grid "Desember 2026":
      - row "Sen Sel Rab Kam Jum Sab Min":
        - columnheader "Sen"
        - columnheader "Sel"
        - columnheader "Rab"
        - columnheader "Kam"
        - columnheader "Jum"
        - columnheader "Sab"
        - columnheader "Min"
      - row "Selasa, 1 Desember 2026, Misi harian · 10 soal Rabu, 2 Desember 2026, Misi harian · 10 soal Kamis, 3 Desember 2026, Misi harian · 10 soal Jumat, 4 Desember 2026, Misi harian · 10 soal Sabtu, 5 Desember 2026, Tryout mingguan Minggu, 6 Desember 2026, Ulang & istirahat":
        - gridcell
        - gridcell "Selasa, 1 Desember 2026, Misi harian · 10 soal" [selected]: 1 Misi
        - gridcell "Rabu, 2 Desember 2026, Misi harian · 10 soal": 2 Misi
        - gridcell "Kamis, 3 Desember 2026, Misi harian · 10 soal": 3 Misi
        - gridcell "Jumat, 4 Desember 2026, Misi harian · 10 soal": 4 Misi
        - gridcell "Sabtu, 5 Desember 2026, Tryout mingguan": 5 Tryout
        - gridcell "Minggu, 6 Desember 2026, Ulang & istirahat": 6 Ulang
      - row "Senin, 7 Desember 2026, Misi harian · 10 soal Selasa, 8 Desember 2026, Misi harian · 10 soal Rabu, 9 Desember 2026, Misi harian · 10 soal Kamis, 10 Desember 2026, Misi harian · 10 soal Jumat, 11 Desember 2026, Misi harian · 10 soal Sabtu, 12 Desember 2026, Tryout mingguan Minggu, 13 Desember 2026, Ulang & istirahat":
        - gridcell "Senin, 7 Desember 2026, Misi harian · 10 soal": 7 Misi
        - gridcell "Selasa, 8 Desember 2026, Misi harian · 10 soal": 8 Misi
        - gridcell "Rabu, 9 Desember 2026, Misi harian · 10 soal": 9 Misi
        - gridcell "Kamis, 10 Desember 2026, Misi harian · 10 soal": 10 Misi
        - gridcell "Jumat, 11 Desember 2026, Misi harian · 10 soal": 11 Misi
        - gridcell "Sabtu, 12 Desember 2026, Tryout mingguan": 12 Tryout
        - gridcell "Minggu, 13 Desember 2026, Ulang & istirahat": 13 Ulang
      - row "Senin, 14 Desember 2026, Misi harian · 10 soal Selasa, 15 Desember 2026, Misi harian · 10 soal Rabu, 16 Desember 2026, Misi harian · 10 soal Kamis, 17 Desember 2026, Misi harian · 10 soal Jumat, 18 Desember 2026, Misi harian · 10 soal Sabtu, 19 Desember 2026, Tryout mingguan Minggu, 20 Desember 2026, Ulang & istirahat":
        - gridcell "Senin, 14 Desember 2026, Misi harian · 10 soal": 14 Misi
        - gridcell "Selasa, 15 Desember 2026, Misi harian · 10 soal": 15 Misi
        - gridcell "Rabu, 16 Desember 2026, Misi harian · 10 soal": 16 Misi
        - gridcell "Kamis, 17 Desember 2026, Misi harian · 10 soal": 17 Misi
        - gridcell "Jumat, 18 Desember 2026, Misi harian · 10 soal": 18 Misi
        - gridcell "Sabtu, 19 Desember 2026, Tryout mingguan": 19 Tryout
        - gridcell "Minggu, 20 Desember 2026, Ulang & istirahat": 20 Ulang
      - row "Senin, 21 Desember 2026, Misi harian · 10 soal Selasa, 22 Desember 2026, Misi harian · 10 soal Rabu, 23 Desember 2026, Misi harian · 10 soal Kamis, 24 Desember 2026, Misi harian · 10 soal Jumat, 25 Desember 2026, Misi harian · 10 soal Sabtu, 26 Desember 2026, Tryout mingguan Minggu, 27 Desember 2026, Ulang & istirahat":
        - gridcell "Senin, 21 Desember 2026, Misi harian · 10 soal": 21 Misi
        - gridcell "Selasa, 22 Desember 2026, Misi harian · 10 soal": 22 Misi
        - gridcell "Rabu, 23 Desember 2026, Misi harian · 10 soal": 23 Misi
        - gridcell "Kamis, 24 Desember 2026, Misi harian · 10 soal": 24 Misi
        - gridcell "Jumat, 25 Desember 2026, Misi harian · 10 soal": 25 Misi
        - gridcell "Sabtu, 26 Desember 2026, Tryout mingguan": 26 Tryout
        - gridcell "Minggu, 27 Desember 2026, Ulang & istirahat": 27 Ulang
      - row "Senin, 28 Desember 2026, Misi harian · 10 soal Selasa, 29 Desember 2026, Misi harian · 10 soal Rabu, 30 Desember 2026, Misi harian · 10 soal Kamis, 31 Desember 2026, Misi harian · 10 soal":
        - gridcell "Senin, 28 Desember 2026, Misi harian · 10 soal": 28 Misi
        - gridcell "Selasa, 29 Desember 2026, Misi harian · 10 soal": 29 Misi
        - gridcell "Rabu, 30 Desember 2026, Misi harian · 10 soal": 30 Misi
        - gridcell "Kamis, 31 Desember 2026, Misi harian · 10 soal": 31 Misi
        - gridcell
        - gridcell
        - gridcell
    - paragraph: Misi Tryout Ulang Ringan UTBK soal dikerjakan
  - region "Rencana hari terpilih":
    - paragraph: Selasa, 1 Desember 2026
    - paragraph: Fase Fondasi pola · 141 hari sebelum UTBK
    - paragraph: Misi harian · 10 soal
    - list:
      - listitem: "- Drill matematika: 5 soal"
      - listitem: "- Mental membaca: 3 soal"
      - listitem: "- Kosakata & logika: 2 soal"
    - link "Kerjakan misi":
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
  257 | 
  258 |     test(
  259 |       'TC-BELAJAR-20: Video library shows a helpful empty state',
  260 |       { tag: ['@belajar', '@negative', '@empty-state'] },
  261 |       async ({ page }) => {
  262 |         await expect(page.getByRole('heading', { name: 'VIDEOMU' })).toBeVisible();
  263 |         await expect(page.getByText(/Belum ada video/)).toBeVisible();
  264 |       }
  265 |     );
  266 |   });
  267 | 
  268 |   test.describe('Tutor Oyen', () => {
  269 |     test.beforeEach(async ({ page }) => {
  270 |       await page.goto('/tutor', { waitUntil: 'domcontentloaded' });
  271 |     });
  272 | 
  273 |     test(
  274 |       'TC-BELAJAR-21: Tutor page displays conversation history and memory panels',
  275 |       { tag: ['@belajar', '@positive'] },
  276 |       async ({ page }) => {
  277 |         const belajar = new BelajarPage(page);
  278 |         await expect(page).toHaveTitle(/Tutor Oyen AI \| oyentembusptn\.ai/);
  279 |         await expect(belajar.main.getByText(/Halo, aku Oyen! Mau belajar apa hari ini/)).toBeVisible();
  280 |         await expect(page.locator('body')).toBeVisible();
  281 |       }
  282 |     );
  283 | 
  284 |     test(
  285 |       'TC-BELAJAR-22: Tutor page displays suggested learning questions',
  286 |       { tag: ['@belajar', '@positive'] },
  287 |       async ({ page }) => {
  288 |         const suggestions = page.getByRole('main').getByRole('button').filter({
  289 |           hasText: /Jelasin|Kenapa|Cara|Gimana|Bantu|Kalau|Ide/i,
  290 |         });
  291 |         await expect(page.getByRole('button', { name: /Ide lain/i }).first()).toBeVisible();
  292 |         expect(await suggestions.count()).toBeGreaterThan(0);
  293 |       }
  294 |     );
  295 | 
  296 |     test(
  297 |       'TC-BELAJAR-23: Sending an empty Tutor prompt is disabled',
  298 |       { tag: ['@belajar', '@negative', '@validation'] },
  299 |       async ({ page }) => {
  300 |         const belajar = new BelajarPage(page);
  301 |         await expect(belajar.tutorInput).toBeVisible();
  302 |         await expect(belajar.tutorSendButton).toBeDisabled();
  303 |       }
  304 |     );
  305 | 
  306 |     test(
  307 |       'TC-BELAJAR-24: Tutor accepts a question in the prompt field without submitting',
  308 |       { tag: ['@belajar', '@positive', '@validation'] },
  309 |       async ({ page }) => {
  310 |         const belajar = new BelajarPage(page);
  311 |         const prompt = 'Jelaskan gradien garis dengan contoh';
  312 |         await belajar.tutorInput.fill(prompt);
  313 |         await expect(belajar.tutorInput).toHaveValue(prompt);
  314 |       }
  315 |     );
  316 |   });
  317 | 
  318 |   test.describe('Study schedule', () => {
  319 |     test.beforeEach(async ({ page }) => {
  320 |       await page.goto('/jadwal', { waitUntil: 'domcontentloaded' });
  321 |     });
  322 | 
  323 |     test(
  324 |       'TC-BELAJAR-25: Study schedule displays the UTBK countdown',
  325 |       { tag: ['@belajar', '@positive'] },
  326 |       async ({ page }) => {
  327 |         const belajar = new BelajarPage(page);
  328 |         await expect(page).toHaveTitle(/Jadwal belajar \| oyentembusptn\.ai/);
  329 |         await expect(belajar.scheduleHeading).toBeVisible();
  330 |         await expect(page.getByText(/\d+ hari lagi menuju UTBK/)).toBeVisible();
  331 |       }
  332 |     );
  333 | 
  334 |     test(
  335 |       'TC-BELAJAR-26: All four study phases are explained',
  336 |       { tag: ['@belajar', '@positive'] },
  337 |       async ({ page }) => {
  338 |         for (const phase of ['Fondasi pola', 'Drill & kecepatan', 'Simulasi', 'Pemantapan']) {
  339 |           await expect(page.getByText(phase, { exact: true }).first()).toBeVisible();
  340 |         }
  341 |       }
  342 |     );
  343 | 
  344 |     test(
  345 |       'TC-BELAJAR-27: Selecting a calendar day updates its daily detail',
  346 |       { tag: ['@belajar', '@positive'] },
  347 |       async ({ page }) => {
  348 |         const belajar = new BelajarPage(page);
  349 |         const dayButton = belajar.main.getByRole('gridcell', {
  350 |           name: /\b\d{1,2} [A-Z][a-z]+ 20\d{2}\b/,
  351 |         }).first();
  352 |         const selectedDate = await dayButton.getAttribute('aria-label');
  353 |         if (!selectedDate) {
  354 |           throw new Error('The selected schedule day is missing its accessible date label.');
  355 |         }
  356 |         await dayButton.click();
> 357 |         await expect(belajar.main.getByText(selectedDate, { exact: true })).toBeVisible();
      |                                                                             ^ Error: expect(locator).toBeVisible() failed
  358 |       }
  359 |     );
  360 | 
  361 |     test(
  362 |       'TC-BELAJAR-28: Calendar can move forward and back one month',
  363 |       { tag: ['@belajar', '@positive'] },
  364 |       async ({ page }) => {
  365 |         const belajar = new BelajarPage(page);
  366 |         const initialMonth = await belajar.monthHeading.textContent();
  367 |         await page.getByRole('button', { name: 'Bulan berikutnya' }).click();
  368 |         await expect(belajar.monthHeading).not.toHaveText(initialMonth || '');
  369 |         await page.getByRole('button', { name: 'Bulan sebelumnya' }).click();
  370 |         await expect(belajar.monthHeading).toHaveText(initialMonth || '');
  371 |       }
  372 |     );
  373 | 
  374 |     test(
  375 |       'TC-BELAJAR-29: Daily reminder provides an editable time control',
  376 |       { tag: ['@belajar', '@positive'] },
  377 |       async ({ page }) => {
  378 |         const belajar = new BelajarPage(page);
  379 |         await expect(page.getByText('Pengingat harian', { exact: true })).toBeVisible();
  380 |         await expect(belajar.calendarReminderInput).toBeVisible();
  381 |         await expect(belajar.calendarReminderInput).toBeEnabled();
  382 |         await expect(belajar.calendarReminderInput).toHaveValue(/^\d{2}:\d{2}$/);
  383 |       }
  384 |     );
  385 | 
  386 |     test(
  387 |       'TC-BELAJAR-30: Calendar export downloads an iCalendar file',
  388 |       { tag: ['@belajar', '@positive', '@download'] },
  389 |       async ({ page }) => {
  390 |         const belajar = new BelajarPage(page);
  391 |         const downloadPromise = page.waitForEvent('download');
  392 |         await belajar.calendarDownloadButton.click();
  393 |         const download = await downloadPromise;
  394 |         expect(download.suggestedFilename()).toMatch(/\.ics$/);
  395 |       }
  396 |     );
  397 | 
  398 |     test(
  399 |       'TC-BELAJAR-31: Schedule provides links to study strategy and daily mission',
  400 |       { tag: ['@belajar', '@positive', '@navigation'] },
  401 |       async ({ page }) => {
  402 |         await expect(page.getByRole('link', { name: 'Ubah strategi' })).toHaveAttribute(
  403 |           'href',
  404 |           '/mulai?next=%2Fjadwal'
  405 |         );
  406 |         await expect(page.locator('a[href="/beranda"]').first()).toHaveAttribute(
  407 |           'href',
  408 |           '/beranda'
  409 |         );
  410 |       }
  411 |     );
  412 |   });
  413 | 
  414 |   test.describe('Guest access restrictions', () => {
  415 |     test.use({ storageState: EMPTY_STORAGE_STATE });
  416 | 
  417 |     for (const [index, path] of ['/flashcard', '/video', '/tutor', '/jadwal'].entries()) {
  418 |       test(
  419 |         `TC-BELAJAR-${String(index + 32).padStart(2, '0')}: Guest access to ${path} redirects to sign-in`,
  420 |         { tag: ['@belajar', '@negative', '@access-control'] },
  421 |         async ({ page }) => {
  422 |           await page.goto(path, { waitUntil: 'domcontentloaded' });
  423 |           await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=/);
  424 |           expect(new URL(page.url()).searchParams.get('callbackUrl')).toBe(path);
  425 |           await expect(page.getByRole('heading', { name: 'Masuk ke akunmu' })).toBeVisible();
  426 |         }
  427 |       );
  428 |     }
  429 |   });
  430 | });
  431 | 
```