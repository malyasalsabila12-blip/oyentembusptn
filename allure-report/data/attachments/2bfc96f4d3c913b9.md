# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\dashboard.spec.ts >> Dashboard Feature - Positive Test Cases >> TC-DASH-09: Dashboard provides an action to join today's mission
- Location: tests\e2e\dashboard.spec.ts:90:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'Ikut misi hari ini' })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: 'Ikut misi hari ini' }) with timeout 10000ms
  - waiting for getByRole('button', { name: 'Ikut misi hari ini' })

```

```yaml
- banner:
  - navigation "Utama":
    - link "Beranda":
      - /url: /beranda
      - text: oyentembusptn.ai
    - button "Akun Malya Salsabila"
    - button "Buka menu"
- main:
  - paragraph: Beranda
  - heading "Halo, Malya." [level=1]
  - paragraph: "Menuju Manajemen · Universitas Indonesia. Fase Fondasi pola: Kenali tiap tipe soal dan pola penyelesaiannya. Belum perlu ngebut."
  - paragraph: UTBK 2027
  - timer: 1 4 2 hari 0 2 jam 2 5 menit 1 2 detik
  - status "Misinya sering telat kekejar, ya?":
    - button "Tutup"
    - paragraph: Atur ulang strategi?
    - heading "Misinya sering telat kekejar, ya?" [level=2]
    - paragraph: 5 dari 5 hari misi terakhir belum tuntas. Bukan berarti kamu kurang niat, mungkin rencananya yang terlalu berat buat jadwalmu sekarang. Targetmu sudah yang paling ringan, jadi coba pasang pengingat di jam yang pasti kosong, atau ubah jawaban survei.
    - list "Hari misi terakhir":
      - 'listitem "Senin: terlewat"'
      - 'listitem "Selasa: terlewat"'
      - 'listitem "Rabu: terlewat"'
      - 'listitem "Kamis: terlewat"'
      - 'listitem "Jumat: terlewat"'
    - link "Atur ulang strategi":
      - /url: /mulai?next=%2Fberanda
    - link "Pasang pengingat":
      - /url: /jadwal
    - button "Nanti saja"
  - 'region "Drill matematika: 5 soal PK & PM"':
    - paragraph: Langkah berikutnya · misi 1 dari 3 · ±15 menit
    - 'heading "Drill matematika: 5 soal PK & PM" [level=2]'
    - paragraph: Drill per tipe soal. Tiap soal salah, tulis polanya dengan kata-katamu sendiri, lalu kerjakan soal sejenis besoknya.
    - button "Mulai misi"
    - 'link "Drill pola: Rata-rata & jumlah data"':
      - /url: /latihan?pola=pk-rata
    - list "Misi hari ini":
      - listitem:
        - button "1 Drill matematika 0/5"
      - listitem:
        - button "2 Mental membaca 0/3"
      - listitem:
        - button "3 Kosakata & logika 0/2"
  - region "Drill matematika":
    - paragraph: Misi 1 · PK & PM
    - heading "Drill matematika" [level=2]
    - paragraph: 0/5 hari ini
    - button "Latihan bebas per subtes"
    - paragraph: Pengetahuan Kuantitatif
    - paragraph: Rata-rata lima bilangan adalah 12. Setelah satu bilangan dihapus, rata-rata empat bilangan sisanya 10. Bilangan yang dihapus adalah…
    - paragraph: Petunjuk
    - list
    - radiogroup "Pilihan jawaban":
      - radio "A 18"
      - radio "B 20"
      - radio "C 22"
      - radio "D 24"
    - paragraph: Pilih jawaban, pembahasannya langsung muncul.
  - complementary:
    - region "Hari ini":
      - heading "Hari ini" [level=2]
      - text: 0 hari beruntun
      - paragraph: 0/10 soal misi
      - progressbar "Progres misi hari ini"
      - paragraph: Belum ada soal yang dijawab hari ini.
    - 'region "Tryout Mingguan SNBT #42"':
      - paragraph: Tryout minggu ini · dibuka
      - 'heading "Tryout Mingguan SNBT #42" [level=2]'
      - text: 26 Nov – 1 Des 1.318 peserta
      - link "Lihat & kerjakan":
        - /url: /tryout/events/335e0bf8-acd1-0256-9f8f-09aee534755e
    - region "Akurasi per subtes":
      - heading "Akurasi per subtes" [level=2]
      - paragraph: Muncul setelah kamu menjawab soal pertama. Dari sini Oyen tahu subtes mana yang perlu dikejar.
    - region "Prediksi skor SNBT":
      - heading "Prediksi skor SNBT" [level=2]
      - paragraph: "Jawab minimal 3 soal misi di tiap subtes. Masih kurang: PU, PPU, PBM, PK, LBI, LBE, PM."
      - progressbar "Subtes dengan data cukup"
      - paragraph: 0/7 subtes siap
    - navigation "Alat belajar lain":
      - heading "Alat belajar lain" [level=2]
      - list:
        - listitem:
          - link "Drill per pola":
            - /url: /latihan
        - listitem:
          - link "Tutor Oyen":
            - /url: /tutor
        - listitem:
          - link "Video penjelasan":
            - /url: /video
        - listitem:
          - link "Flashcard":
            - /url: /flashcard
        - listitem:
          - link "Jadwal belajar":
            - /url: /jadwal
        - listitem:
          - link "Clan PTN":
            - /url: /clan
        - listitem:
          - link "Ubah strategi":
            - /url: /mulai?next=%2Fberanda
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
  2   | import { DashboardPage } from '../../pages/DashboardPage';
  3   | import { AccountPage } from '../../pages/AccountPage';
  4   | 
  5   | const EMPTY_STORAGE_STATE = { cookies: [], origins: [] };
  6   | 
  7   | test.describe('Dashboard Feature - Positive Test Cases', () => {
  8   |   test.beforeEach(async ({ page }) => {
  9   |     await page.goto('/beranda', { waitUntil: 'domcontentloaded' });
  10  |     await expect(page.getByRole('heading', { name: /Halo,/ })).toBeVisible();
  11  |   });
  12  | 
  13  |   test(
  14  |     'TC-DASH-01: Authenticated user can open the dashboard directly',
  15  |     { tag: ['@dashboard', '@positive', '@smoke'] },
  16  |     async ({ page }) => {
  17  |       await expect(page).toHaveURL(/\/beranda(?:\?.*)?$/);
  18  |     }
  19  |   );
  20  | 
  21  |   test(
  22  |     'TC-DASH-02: Dashboard displays the expected page title',
  23  |     { tag: ['@dashboard', '@positive', '@ui'] },
  24  |     async ({ page }) => {
  25  |       await expect(page).toHaveTitle(/Beranda \| oyentembusptn\.ai/);
  26  |     }
  27  |   );
  28  | 
  29  |   test(
  30  |     'TC-DASH-03: Dashboard greets the authenticated user',
  31  |     { tag: ['@dashboard', '@positive', '@ui'] },
  32  |     async ({ page }) => {
  33  |       const dashboard = new DashboardPage(page);
  34  |       await expect(dashboard.welcomeHeading).toBeVisible();
  35  |       await expect(dashboard.welcomeHeading).toContainText('Halo,');
  36  |     }
  37  |   );
  38  | 
  39  |   test(
  40  |     'TC-DASH-04: Dashboard shows the current study phase guidance',
  41  |     { tag: ['@dashboard', '@positive'] },
  42  |     async ({ page }) => {
  43  |       await expect(page.getByText(/Fase Fondasi pola:/)).toBeVisible();
  44  |     }
  45  |   );
  46  | 
  47  |   test(
  48  |     'TC-DASH-05: Primary navigation exposes the home and tryout destinations',
  49  |     { tag: ['@dashboard', '@positive', '@navigation'] },
  50  |     async ({ page }) => {
  51  |       const dashboard = new DashboardPage(page);
  52  |       await expect(dashboard.primaryNavigation.locator('a[href="/beranda"]').first())
  53  |         .toHaveAttribute('href', '/beranda');
  54  |       await expect(dashboard.primaryNavigation.getByRole('link', { name: 'Tryout' }))
  55  |         .toHaveAttribute('href', '/tryout/events');
  56  |     }
  57  |   );
  58  | 
  59  |   test(
  60  |     'TC-DASH-06: Daily mission progress is exposed as an accessible progress bar',
  61  |     { tag: ['@dashboard', '@positive', '@a11y'] },
  62  |     async ({ page }) => {
  63  |       const dashboard = new DashboardPage(page);
  64  |       await expect(dashboard.missionProgressBar).toBeVisible();
  65  |       await expect(dashboard.missionProgressBar).toHaveAttribute('aria-valuenow', /\d+/);
  66  |       await expect(dashboard.missionProgressBar).toHaveAttribute('aria-valuemax', /\d+/);
  67  |     }
  68  |   );
  69  | 
  70  |   test(
  71  |     'TC-DASH-07: Next mission card displays its title and guidance',
  72  |     { tag: ['@dashboard', '@positive'] },
  73  |     async ({ page }) => {
  74  |       const dashboard = new DashboardPage(page);
  75  |       await expect(dashboard.nextMissionHeading).toBeVisible();
  76  |       await expect(page.getByText(/Drill per tipe soal/)).toBeVisible();
  77  |     }
  78  |   );
  79  | 
  80  |   test(
  81  |     'TC-DASH-08: User can start the recommended mission',
  82  |     { tag: ['@dashboard', '@positive'] },
  83  |     async ({ page }) => {
  84  |       const dashboard = new DashboardPage(page);
  85  |       await expect(dashboard.startMissionBtn).toBeVisible();
  86  |       await expect(dashboard.startMissionBtn).toBeEnabled();
  87  |     }
  88  |   );
  89  | 
  90  |   test(
  91  |     "TC-DASH-09: Dashboard provides an action to join today's mission",
  92  |     { tag: ['@dashboard', '@positive'] },
  93  |     async ({ page }) => {
  94  |       const dashboard = new DashboardPage(page);
> 95  |       await expect(dashboard.joinMissionBtn).toBeVisible();
      |                                              ^ Error: expect(locator).toBeVisible() failed
  96  |       await expect(dashboard.joinMissionBtn).toBeEnabled();
  97  |     }
  98  |   );
  99  | 
  100 |   test(
  101 |     'TC-DASH-10: Daily mission list contains all three learning steps',
  102 |     { tag: ['@dashboard', '@positive'] },
  103 |     async ({ page }) => {
  104 |       await expect(page.getByRole('button', { name: /Drill matematika/ })).toBeVisible();
  105 |       await expect(page.getByRole('button', { name: /Mental membaca/ })).toBeVisible();
  106 |       await expect(page.getByRole('button', { name: /Kosakata & logika/ })).toBeVisible();
  107 |     }
  108 |   );
  109 | 
  110 |   test(
  111 |     'TC-DASH-11: Recommended pattern drill links to its practice route',
  112 |     { tag: ['@dashboard', '@positive', '@navigation'] },
  113 |     async ({ page }) => {
  114 |       const dashboard = new DashboardPage(page);
  115 |       await expect(dashboard.patternDrillLink).toHaveAttribute('href', /\/latihan\?pola=/);
  116 |     }
  117 |   );
  118 | 
  119 |   test(
  120 |     'TC-DASH-12: Reminder action links to the study schedule',
  121 |     { tag: ['@dashboard', '@positive', '@navigation'] },
  122 |     async ({ page }) => {
  123 |       const dashboard = new DashboardPage(page);
  124 |       await expect(dashboard.reminderLink).toHaveAttribute('href', '/jadwal');
  125 |     }
  126 |   );
  127 | 
  128 |   test(
  129 |     'TC-DASH-13: Dashboard displays the current practice question',
  130 |     { tag: ['@dashboard', '@positive'] },
  131 |     async ({ page }) => {
  132 |       const dashboard = new DashboardPage(page);
  133 |       await expect(dashboard.questionPrompt).toBeVisible();
  134 |     }
  135 |   );
  136 | 
  137 |   test(
  138 |     'TC-DASH-14: Practice question provides four enabled answer options',
  139 |     { tag: ['@dashboard', '@positive'] },
  140 |     async ({ page }) => {
  141 |       const dashboard = new DashboardPage(page);
  142 |       await expect(dashboard.answerOptions).toHaveCount(4);
  143 |       for (const option of await dashboard.answerOptions.all()) {
  144 |         await expect(option).toBeEnabled();
  145 |       }
  146 |     }
  147 |   );
  148 | 
  149 |   test(
  150 |     'TC-DASH-15: User can access free practice from the dashboard',
  151 |     { tag: ['@dashboard', '@positive'] },
  152 |     async ({ page }) => {
  153 |       const dashboard = new DashboardPage(page);
  154 |       await expect(dashboard.freePracticeBtn).toBeVisible();
  155 |       await expect(dashboard.freePracticeBtn).toBeEnabled();
  156 |     }
  157 |   );
  158 | 
  159 |   test(
  160 |     'TC-DASH-16: Today panel shows mission activity and streak information',
  161 |     { tag: ['@dashboard', '@positive'] },
  162 |     async ({ page }) => {
  163 |       const dashboard = new DashboardPage(page);
  164 |       await expect(dashboard.todayHeading).toBeVisible();
  165 |       await expect(dashboard.streakSummary).toBeVisible();
  166 |       await expect(page.getByText(/\d+\/\d+ soal misi/)).toBeVisible();
  167 |     }
  168 |   );
  169 | 
  170 |   test(
  171 |     'TC-DASH-17: Dashboard displays the weekly tryout details',
  172 |     { tag: ['@dashboard', '@positive'] },
  173 |     async ({ page }) => {
  174 |       const dashboard = new DashboardPage(page);
  175 |       await expect(dashboard.weeklyTryoutHeading).toBeVisible();
  176 |       await expect(page.getByText(/[\d.,]+ peserta/)).toBeVisible();
  177 |     }
  178 |   );
  179 | 
  180 |   test(
  181 |     'TC-DASH-18: Weekly tryout action links to its event page',
  182 |     { tag: ['@dashboard', '@positive', '@navigation'] },
  183 |     async ({ page }) => {
  184 |       const dashboard = new DashboardPage(page);
  185 |       await expect(dashboard.weeklyTryoutLink).toHaveAttribute('href', /^\/tryout\/events\//);
  186 |     }
  187 |   );
  188 | 
  189 |   test(
  190 |     'TC-DASH-19: Dashboard exposes the other study tools',
  191 |     { tag: ['@dashboard', '@positive', '@navigation'] },
  192 |     async ({ page }) => {
  193 |       const dashboard = new DashboardPage(page);
  194 |       await expect(dashboard.learningToolsHeading).toBeVisible();
  195 |       for (const linkName of ['Drill per pola', 'Tutor Oyen', 'Video penjelasan', 'Flashcard', 'Jadwal belajar', 'Clan PTN']) {
```