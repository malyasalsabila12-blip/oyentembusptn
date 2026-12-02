# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\belajar.spec.ts >> Belajar Feature - Test Cases >> Pattern drills >> TC-BELAJAR-05: Selecting a pattern opens its practice question
- Location: tests\e2e\belajar.spec.ts:55:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('main').getByRole('heading', { name: 'Rata-rata & jumlah data' })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('main').getByRole('heading', { name: 'Rata-rata & jumlah data' }) with timeout 10000ms
  - waiting for getByRole('main').getByRole('heading', { name: 'Rata-rata & jumlah data' })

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
  - paragraph: Latihan
  - heading "Drill per pola soal." [level=1]
  - paragraph: Tiap tipe soal SNBT punya pola. Kerjakan satu pola sampai semua soalnya benar tanpa petunjuk, baru pindah ke pola berikutnya. Kunci polanya terbuka setelah kamu mencoba.
  - paragraph: Pola dikuasai
  - paragraph: 0/18
  - button "Lanjut dari sini Rata-rata & jumlah data"
  - region "Drill matematika PK · PM":
    - heading "Drill matematika PK · PM" [level=2]
    - list:
      - listitem:
        - button "PK Mudah 5 soal Rata-rata & jumlah data 0 dari 5 benar Ubah rata-rata jadi jumlah (rata-rata × banyak data), lalu kerjakan dengan jumlah. Lanjutkan drill →": PK Mudah 5 soal Rata-rata & jumlah data Ubah rata-rata jadi jumlah (rata-rata × banyak data), lalu kerjakan dengan jumlah. Lanjutkan drill →
      - listitem:
        - button "PK Sedang 5 soal Persen & diskon bertingkat 0 dari 5 benar Kunci pola terbuka setelah mencoba Mulai drill →": PK Sedang 5 soal Persen & diskon bertingkat Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "PK Mudah 5 soal Persamaan linear 0 dari 5 benar Kunci pola terbuka setelah mencoba Mulai drill →": PK Mudah 5 soal Persamaan linear Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "PK Sedang 5 soal Perbandingan & skala 0 dari 5 benar Kunci pola terbuka setelah mencoba Mulai drill →": PK Sedang 5 soal Perbandingan & skala Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "PM Sedang 7 soal Substitusi titik ke fungsi 0 dari 7 benar Kunci pola terbuka setelah mencoba Mulai drill →": PM Sedang 7 soal Substitusi titik ke fungsi Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "PM Sedang 7 soal Dua persamaan, dua variabel 0 dari 7 benar Kunci pola terbuka setelah mencoba Mulai drill →": PM Sedang 7 soal Dua persamaan, dua variabel Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "PM Sulit 6 soal Peluang 0 dari 6 benar Kunci pola terbuka setelah mencoba Mulai drill →": PM Sulit 6 soal Peluang Kunci pola terbuka setelah mencoba Mulai drill →
  - region "Mental membaca LBI · PBM · LBE":
    - heading "Mental membaca LBI · PBM · LBE" [level=2]
    - list:
      - listitem:
        - button "PBM Mudah 10 soal Kata baku 0 dari 10 benar Kunci pola terbuka setelah mencoba Mulai drill →": PBM Mudah 10 soal Kata baku Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "PBM Sedang 10 soal Kalimat efektif 0 dari 10 benar Kunci pola terbuka setelah mencoba Mulai drill →": PBM Sedang 10 soal Kalimat efektif Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "LBI Sulit 18 soal Simpulan & maksud penulis 0 dari 18 benar Kunci pola terbuka setelah mencoba Mulai drill →": LBI Sulit 18 soal Simpulan & maksud penulis Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "LBI Sedang 12 soal Makna kata dalam konteks 0 dari 12 benar Kunci pola terbuka setelah mencoba Mulai drill →": LBI Sedang 12 soal Makna kata dalam konteks Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "LBE Sedang 10 soal Vocabulary in context 0 dari 10 benar Kunci pola terbuka setelah mencoba Mulai drill →": LBE Sedang 10 soal Vocabulary in context Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "LBE Sedang 10 soal Connectors 0 dari 10 benar Kunci pola terbuka setelah mencoba Mulai drill →": LBE Sedang 10 soal Connectors Kunci pola terbuka setelah mencoba Mulai drill →
  - region "Kosakata & logika PU · PPU":
    - heading "Kosakata & logika PU · PPU" [level=2]
    - list:
      - listitem:
        - button "PU Sedang 10 soal Semua, sebagian, tidak ada 0 dari 10 benar Kunci pola terbuka setelah mencoba Mulai drill →": PU Sedang 10 soal Semua, sebagian, tidak ada Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "PU Sulit 10 soal Jika–maka 0 dari 10 benar Kunci pola terbuka setelah mencoba Mulai drill →": PU Sulit 10 soal Jika–maka Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "PU Sedang 10 soal Pola bilangan & huruf 0 dari 10 benar Kunci pola terbuka setelah mencoba Mulai drill →": PU Sedang 10 soal Pola bilangan & huruf Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "PPU Mudah 10 soal Makna & sinonim kata 0 dari 10 benar Kunci pola terbuka setelah mencoba Mulai drill →": PPU Mudah 10 soal Makna & sinonim kata Kunci pola terbuka setelah mencoba Mulai drill →
      - listitem:
        - button "PPU Mudah 10 soal Antonim 0 dari 10 benar Kunci pola terbuka setelah mencoba Mulai drill →": PPU Mudah 10 soal Antonim Kunci pola terbuka setelah mencoba Mulai drill →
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
  1   | import { test, expect } from '@playwright/test';
  2   | import { BelajarPage } from '../../pages/BelajarPage';
  3   | 
  4   | const EMPTY_STORAGE_STATE = { cookies: [], origins: [] };
  5   | 
  6   | test.describe('Belajar Feature - Test Cases', () => {
  7   |   test.describe('Pattern drills', () => {
  8   |     test.beforeEach(async ({ page }) => {
  9   |       await page.goto('/latihan', { waitUntil: 'domcontentloaded' });
  10  |     });
  11  | 
  12  |     test(
  13  |       'TC-BELAJAR-01: Pattern drill page displays its title',
  14  |       { tag: ['@belajar', '@positive', '@smoke'] },
  15  |       async ({ page }) => {
  16  |         const belajar = new BelajarPage(page);
  17  |         await expect(page).toHaveTitle(/Latihan per pola soal \| oyentembusptn\.ai/);
  18  |         await expect(belajar.practiceHeading).toBeVisible();
  19  |       }
  20  |     );
  21  | 
  22  |     test(
  23  |       'TC-BELAJAR-02: Pattern drill instructions and mastery progress are visible',
  24  |       { tag: ['@belajar', '@positive'] },
  25  |       async ({ page }) => {
  26  |         const belajar = new BelajarPage(page);
  27  |         await expect(page.getByText(/Tiap tipe soal SNBT punya pola/)).toBeVisible();
  28  |         await expect(page.getByText('Pola dikuasai', { exact: true })).toBeVisible();
  29  |         await expect(belajar.masteryProgress).toBeVisible();
  30  |       }
  31  |     );
  32  | 
  33  |     test(
  34  |       'TC-BELAJAR-03: All three drill categories and 18 pattern cards are listed',
  35  |       { tag: ['@belajar', '@positive'] },
  36  |       async ({ page }) => {
  37  |         const belajar = new BelajarPage(page);
  38  |         for (const category of ['Drill matematika', 'Mental membaca', 'Kosakata & logika']) {
  39  |           await expect(belajar.main.getByRole('heading', { name: new RegExp(category) })).toBeVisible();
  40  |         }
  41  |         await expect(belajar.drillCards).toHaveCount(18);
  42  |       }
  43  |     );
  44  | 
  45  |     test(
  46  |       'TC-BELAJAR-04: Recommended continuation is available',
  47  |       { tag: ['@belajar', '@positive'] },
  48  |       async ({ page }) => {
  49  |         const belajar = new BelajarPage(page);
  50  |         await expect(belajar.recommendedDrill).toBeVisible();
  51  |         await expect(belajar.recommendedDrill).toBeEnabled();
  52  |       }
  53  |     );
  54  | 
  55  |     test(
  56  |       'TC-BELAJAR-05: Selecting a pattern opens its practice question',
  57  |       { tag: ['@belajar', '@positive', '@navigation'] },
  58  |       async ({ page }) => {
  59  |         const belajar = new BelajarPage(page);
  60  |         const card = belajar.drillCard('Rata-rata & jumlah data').first();
  61  |         await card.scrollIntoViewIfNeeded();
  62  |         await card.click({ force: true });
> 63  |         await expect(belajar.main.getByRole('heading', { name: 'Rata-rata & jumlah data' })).toBeVisible();
      |                                                                                              ^ Error: expect(locator).toBeVisible() failed
  64  |         await expect(belajar.questionPrompt).toBeVisible();
  65  |       }
  66  |     );
  67  | 
  68  |     test(
  69  |       'TC-BELAJAR-06: Practice question displays four enabled answer options',
  70  |       { tag: ['@belajar', '@positive'] },
  71  |       async ({ page }) => {
  72  |         await page.goto('/latihan?pola=pk-rata', { waitUntil: 'domcontentloaded' });
  73  |         const belajar = new BelajarPage(page);
  74  |         await expect(belajar.questionPrompt).toBeVisible();
  75  |         await expect(belajar.answerOptions).toHaveCount(4);
  76  |         for (const option of await belajar.answerOptions.all()) {
  77  |           await expect(option).toBeEnabled();
  78  |         }
  79  |       }
  80  |     );
  81  | 
  82  |     test(
  83  |       'TC-BELAJAR-07: Practice question exposes its hint section',
  84  |       { tag: ['@belajar', '@positive'] },
  85  |       async ({ page }) => {
  86  |         await page.goto('/latihan?pola=pk-rata', { waitUntil: 'domcontentloaded' });
  87  |         const belajar = new BelajarPage(page);
  88  |         await expect(belajar.hintLabel).toBeVisible();
  89  |         await expect(page.getByText(/Pilih jawaban, pembahasannya langsung muncul/)).toBeVisible();
  90  |       }
  91  |     );
  92  | 
  93  |     test(
  94  |       'TC-BELAJAR-08: Unknown pattern query returns to the available pattern list',
  95  |       { tag: ['@belajar', '@negative'] },
  96  |       async ({ page }) => {
  97  |         await page.goto('/latihan?pola=invalid-pattern', { waitUntil: 'domcontentloaded' });
  98  |         const belajar = new BelajarPage(page);
  99  |         await expect(belajar.practiceHeading).toBeVisible();
  100 |         await expect(belajar.drillCards).toHaveCount(18);
  101 |         await expect(belajar.questionPrompt).toHaveCount(0);
  102 |       }
  103 |     );
  104 |   });
  105 | 
  106 |   test.describe('Flashcards', () => {
  107 |     test.beforeEach(async ({ page }) => {
  108 |       await page.goto('/flashcard', { waitUntil: 'domcontentloaded' });
  109 |     });
  110 | 
  111 |     test(
  112 |       'TC-BELAJAR-09: Flashcard page displays its title and introduction',
  113 |       { tag: ['@belajar', '@positive'] },
  114 |       async ({ page }) => {
  115 |         await expect(page).toHaveTitle(/Flashcard \| oyentembusptn\.ai/);
  116 |         await expect(page.getByRole('heading', { name: 'Hafalan yang nempel.' })).toBeVisible();
  117 |         await expect(page.getByText(/Kartu diulang pas kamu hampir lupa/)).toBeVisible();
  118 |       }
  119 |     );
  120 | 
  121 |     test(
  122 |       'TC-BELAJAR-10: Flashcard dashboard displays review and mastery totals',
  123 |       { tag: ['@belajar', '@positive'] },
  124 |       async ({ page }) => {
  125 |         const belajar = new BelajarPage(page);
  126 |         for (const label of ['Diulang hari ini', 'Jatuh tempo', 'Dikuasai']) {
  127 |           await expect(belajar.main.getByText(label, { exact: true })).toBeVisible();
  128 |         }
  129 |         await expect(belajar.main.getByText(/\d+\s*\/\s*154/)).toBeVisible();
  130 |       }
  131 |     );
  132 | 
  133 |     test(
  134 |       'TC-BELAJAR-11: All five flashcard decks and their card counts are available',
  135 |       { tag: ['@belajar', '@positive'] },
  136 |       async ({ page }) => {
  137 |         const belajar = new BelajarPage(page);
  138 |         await expect(belajar.flashcardDecks).toHaveCount(5);
  139 |         for (const deck of [
  140 |           'Kunci pola',
  141 |           'Rumus matematika',
  142 |           'Kosakata Indonesia',
  143 |           'English vocabulary',
  144 |           'Logika',
  145 |         ]) {
  146 |           await expect(belajar.flashcardDeck(deck)).toBeVisible();
  147 |         }
  148 |       }
  149 |     );
  150 | 
  151 |     test(
  152 |       'TC-BELAJAR-12: Empty wrong-answer deck links back to practice',
  153 |       { tag: ['@belajar', '@negative', '@empty-state'] },
  154 |       async ({ page }) => {
  155 |         const wrongAnswers = page.getByRole('link', { name: /Dari soal yang salah/ });
  156 |         await expect(page.getByText(/Belum ada soal yang salah/)).toBeVisible();
  157 |         await expect(wrongAnswers).toHaveAttribute('href', '/latihan');
  158 |       }
  159 |     );
  160 | 
  161 |     test(
  162 |       'TC-BELAJAR-13: Opening a deck presents the first card without recording a rating',
  163 |       { tag: ['@belajar', '@positive'] },
```