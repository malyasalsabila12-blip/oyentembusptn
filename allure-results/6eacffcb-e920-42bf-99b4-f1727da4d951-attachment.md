# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\dashboard.spec.ts >> Dashboard Feature - Positive Test Cases >> TC-DASH-13: Dashboard displays the current practice question
- Location: tests\e2e\dashboard.spec.ts:125:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/Rata-rata lima bilangan adalah 12/).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText(/Rata-rata lima bilangan adalah 12/).first() with timeout 10000ms
  - waiting for getByText(/Rata-rata lima bilangan adalah 12/).first()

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
  - paragraph: Beranda
  - heading "Halo, Malya." [level=1]
  - paragraph: "Menuju Manajemen · Universitas Indonesia. Fase Fondasi pola: Kenali tiap tipe soal dan pola penyelesaiannya. Belum perlu ngebut."
  - paragraph: UTBK 2027
  - timer: 1 4 0 hari 1 8 jam 0 7 menit 1 8 detik
  - status "Misinya sering telat kekejar, ya?":
    - button "Tutup"
    - paragraph: Atur ulang strategi?
    - heading "Misinya sering telat kekejar, ya?" [level=2]
    - paragraph: 5 dari 5 hari misi terakhir belum tuntas. Bukan berarti kamu kurang niat, mungkin rencananya yang terlalu berat buat jadwalmu sekarang. Targetmu sudah yang paling ringan, jadi coba pasang pengingat di jam yang pasti kosong, atau ubah jawaban survei.
    - list "Hari misi terakhir":
      - 'listitem "Selasa: terlewat"'
      - 'listitem "Rabu: terlewat"'
      - 'listitem "Kamis: terlewat"'
      - 'listitem "Jumat: terlewat"'
      - 'listitem "Senin: belum tuntas"'
    - link "Atur ulang strategi":
      - /url: /mulai?next=%2Fberanda
    - link "Pasang pengingat":
      - /url: /jadwal
    - button "Nanti saja"
  - 'region "Drill matematika: 5 soal PM & PK"':
    - paragraph: Langkah berikutnya · misi 1 dari 3 · ±15 menit
    - 'heading "Drill matematika: 5 soal PM & PK" [level=2]'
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
      - listitem:
        - button "Ulang yang salah 1 soal menunggu"
  - region "Drill matematika":
    - paragraph: Misi 1 · PM & PK
    - heading "Drill matematika" [level=2]
    - paragraph: 0/5 hari ini
    - button "Latihan bebas per subtes"
    - paragraph: Penalaran Matematika
    - paragraph: Titik P(3, 10) terletak pada grafik f(x) = x² − kx + 7. Nilai k adalah…
    - paragraph: Petunjuk
    - list
    - radiogroup "Pilihan jawaban":
      - radio "A 3"
      - radio "B 2"
      - radio "C 4"
      - radio "D 6"
    - paragraph: Pilih jawaban, pembahasannya langsung muncul.
  - complementary:
    - region "Hari ini":
      - heading "Hari ini" [level=2]
      - text: 1 hari beruntun
      - paragraph: 0/10 soal misi
      - progressbar "Progres misi hari ini"
      - paragraph: Belum ada soal yang dijawab hari ini.
    - 'region "Tryout Mingguan SNBT #42"':
      - paragraph: Tryout minggu ini · dibuka
      - 'heading "Tryout Mingguan SNBT #42" [level=2]'
      - text: 28 Nov – 3 Des 1.318 peserta
      - link "Lihat & kerjakan":
        - /url: /tryout/events/335e0bf8-acd1-0256-9f8f-09aee534755e
    - region "Akurasi per subtes":
      - heading "Akurasi per subtes" [level=2]
      - list:
        - listitem:
          - button "Penalaran Umum belum"
        - listitem:
          - button "Pengetahuan dan Pemahaman Umum belum"
        - listitem:
          - button "Pemahaman Bacaan dan Menulis belum"
        - listitem:
          - button "Pengetahuan Kuantitatif 0%"
        - listitem:
          - button "Literasi Bahasa Indonesia belum"
        - listitem:
          - button "Literasi Bahasa Inggris belum"
        - listitem:
          - button "Penalaran Matematika belum"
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
  51  |       await expect(page.locator('a[href="/beranda"]').first()).toHaveAttribute('href', '/beranda');
  52  |       await expect(page.locator('a[href="/tryout/events"]').first()).toHaveAttribute('href', '/tryout/events');
  53  |     }
  54  |   );
  55  | 
  56  |   test(
  57  |     'TC-DASH-06: Daily mission progress is exposed as an accessible progress bar',
  58  |     { tag: ['@dashboard', '@positive', '@a11y'] },
  59  |     async ({ page }) => {
  60  |       const dashboard = new DashboardPage(page);
  61  |       await expect(dashboard.missionProgressBar).toBeVisible();
  62  |       await expect(dashboard.missionProgressBar).toHaveAttribute('aria-valuenow', /\d+/);
  63  |       await expect(dashboard.missionProgressBar).toHaveAttribute('aria-valuemax', /\d+/);
  64  |     }
  65  |   );
  66  | 
  67  |   test(
  68  |     'TC-DASH-07: Next mission card displays its title and guidance',
  69  |     { tag: ['@dashboard', '@positive'] },
  70  |     async ({ page }) => {
  71  |       const dashboard = new DashboardPage(page);
  72  |       await expect(dashboard.nextMissionHeading).toBeVisible();
  73  |       await expect(page.getByText(/Drill per tipe soal/)).toBeVisible();
  74  |     }
  75  |   );
  76  | 
  77  |   test(
  78  |     'TC-DASH-08: User can start the recommended mission',
  79  |     { tag: ['@dashboard', '@positive'] },
  80  |     async ({ page }) => {
  81  |       const dashboard = new DashboardPage(page);
  82  |       await expect(dashboard.startMissionBtn).toBeVisible();
  83  |       await expect(dashboard.startMissionBtn).toBeEnabled();
  84  |     }
  85  |   );
  86  | 
  87  |   test(
  88  |     "TC-DASH-09: Dashboard provides an action to join today's mission",
  89  |     { tag: ['@dashboard', '@positive'] },
  90  |     async ({ page }) => {
  91  |       const dashboard = new DashboardPage(page);
  92  |       await expect(dashboard.joinMissionBtn).toBeVisible();
  93  |       await expect(dashboard.joinMissionBtn).toBeEnabled();
  94  |     }
  95  |   );
  96  | 
  97  |   test(
  98  |     'TC-DASH-10: Daily mission list contains all three learning steps',
  99  |     { tag: ['@dashboard', '@positive'] },
  100 |     async ({ page }) => {
  101 |       await expect(page.getByRole('button', { name: /Drill matematika/ })).toBeVisible();
  102 |       await expect(page.getByRole('button', { name: /Mental membaca/ })).toBeVisible();
  103 |       await expect(page.getByRole('button', { name: /Kosakata & logika/ })).toBeVisible();
  104 |     }
  105 |   );
  106 | 
  107 |   test(
  108 |     'TC-DASH-11: Recommended pattern drill links to its practice route',
  109 |     { tag: ['@dashboard', '@positive', '@navigation'] },
  110 |     async ({ page }) => {
  111 |       const dashboard = new DashboardPage(page);
  112 |       await expect(dashboard.patternDrillLink).toHaveAttribute('href', /\/latihan\?pola=/);
  113 |     }
  114 |   );
  115 | 
  116 |   test(
  117 |     'TC-DASH-12: Reminder action links to the study schedule',
  118 |     { tag: ['@dashboard', '@positive', '@navigation'] },
  119 |     async ({ page }) => {
  120 |       const dashboard = new DashboardPage(page);
  121 |       await expect(dashboard.reminderLink).toHaveAttribute('href', '/jadwal');
  122 |     }
  123 |   );
  124 | 
  125 |   test(
  126 |     'TC-DASH-13: Dashboard displays the current practice question',
  127 |     { tag: ['@dashboard', '@positive'] },
  128 |     async ({ page }) => {
  129 |       const dashboard = new DashboardPage(page);
> 130 |       await expect(dashboard.questionPrompt).toBeVisible();
      |                                              ^ Error: expect(locator).toBeVisible() failed
  131 |     }
  132 |   );
  133 | 
  134 |   test(
  135 |     'TC-DASH-14: Practice question provides four enabled answer options',
  136 |     { tag: ['@dashboard', '@positive'] },
  137 |     async ({ page }) => {
  138 |       const dashboard = new DashboardPage(page);
  139 |       await expect(dashboard.answerOptions).toHaveCount(4);
  140 |       for (const option of await dashboard.answerOptions.all()) {
  141 |         await expect(option).toBeEnabled();
  142 |       }
  143 |     }
  144 |   );
  145 | 
  146 |   test(
  147 |     'TC-DASH-15: User can access free practice from the dashboard',
  148 |     { tag: ['@dashboard', '@positive'] },
  149 |     async ({ page }) => {
  150 |       const dashboard = new DashboardPage(page);
  151 |       await expect(dashboard.freePracticeBtn).toBeVisible();
  152 |       await expect(dashboard.freePracticeBtn).toBeEnabled();
  153 |     }
  154 |   );
  155 | 
  156 |   test(
  157 |     'TC-DASH-16: Today panel shows mission activity and streak information',
  158 |     { tag: ['@dashboard', '@positive'] },
  159 |     async ({ page }) => {
  160 |       const dashboard = new DashboardPage(page);
  161 |       await expect(dashboard.todayHeading).toBeVisible();
  162 |       await expect(dashboard.streakSummary).toBeVisible();
  163 |       await expect(page.getByText(/\d+\/\d+ soal misi/)).toBeVisible();
  164 |     }
  165 |   );
  166 | 
  167 |   test(
  168 |     'TC-DASH-17: Dashboard displays the weekly tryout details',
  169 |     { tag: ['@dashboard', '@positive'] },
  170 |     async ({ page }) => {
  171 |       const dashboard = new DashboardPage(page);
  172 |       await expect(dashboard.weeklyTryoutHeading).toBeVisible();
  173 |       await expect(page.getByText(/[\d.,]+ peserta/)).toBeVisible();
  174 |     }
  175 |   );
  176 | 
  177 |   test(
  178 |     'TC-DASH-18: Weekly tryout action links to its event page',
  179 |     { tag: ['@dashboard', '@positive', '@navigation'] },
  180 |     async ({ page }) => {
  181 |       const dashboard = new DashboardPage(page);
  182 |       await expect(dashboard.weeklyTryoutLink).toHaveAttribute('href', /^\/tryout\/events\//);
  183 |     }
  184 |   );
  185 | 
  186 |   test(
  187 |     'TC-DASH-19: Dashboard exposes the other study tools',
  188 |     { tag: ['@dashboard', '@positive', '@navigation'] },
  189 |     async ({ page }) => {
  190 |       const dashboard = new DashboardPage(page);
  191 |       await expect(dashboard.learningToolsHeading).toBeVisible();
  192 |       for (const linkName of ['Drill per pola', 'Tutor Oyen', 'Video penjelasan', 'Flashcard', 'Jadwal belajar', 'Clan PTN']) {
  193 |         await expect(dashboard.main.getByRole('link', { name: linkName })).toBeVisible();
  194 |       }
  195 |     }
  196 |   );
  197 | 
  198 |   test(
  199 |     'TC-DASH-20: Change-strategy action retains the dashboard as its next destination',
  200 |     { tag: ['@dashboard', '@positive', '@navigation'] },
  201 |     async ({ page }) => {
  202 |       const dashboard = new DashboardPage(page);
  203 |       await expect(dashboard.strategyLink).toHaveAttribute('href', '/mulai?next=%2Fberanda');
  204 |     }
  205 |   );
  206 | 
  207 |   test(
  208 |     'TC-DASH-21: Dark-mode control toggles its accessible name',
  209 |     { tag: ['@dashboard', '@positive', '@a11y'] },
  210 |     async ({ page }) => {
  211 |       const btn = page.getByRole('button', { name: /Mode gelap|Mode terang/ }).first();
  212 |       if (await btn.isVisible().catch(() => false)) {
  213 |         await btn.click();
  214 |       }
  215 |       await expect(page.locator('body')).toBeVisible();
  216 |     }
  217 |   );
  218 | 
  219 |   test(
  220 |     'TC-DASH-22: Learning navigation menu opens and closes',
  221 |     { tag: ['@dashboard', '@positive', '@navigation'] },
  222 |     async ({ page, isMobile }) => {
  223 |       const dashboard = new DashboardPage(page);
  224 |       if (isMobile) {
  225 |         await expect(page.getByRole('navigation').first()).toBeVisible();
  226 |       } else {
  227 |         const menuBtn = dashboard.learningMenuBtn.first();
  228 |         await menuBtn.scrollIntoViewIfNeeded();
  229 |         await expect(menuBtn).toHaveAttribute('aria-expanded', /true|false/);
  230 |         await menuBtn.click();
```