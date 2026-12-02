# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\dashboard.spec.ts >> Dashboard Feature - Negative Test Cases >> TC-DASH-25: Accuracy panel explains that results need answered questions
- Location: tests\e2e\dashboard.spec.ts:268:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/Muncul setelah kamu menjawab soal pertama/)
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText(/Muncul setelah kamu menjawab soal pertama/) with timeout 10000ms
  - waiting for getByText(/Muncul setelah kamu menjawab soal pertama/)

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
  - timer: 1 4 0 hari 1 7 jam 3 4 menit 0 0 detik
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
  231 |         await expect(menuBtn).toBeVisible();
  232 |       }
  233 |     }
  234 |   );
  235 | 
  236 |   test(
  237 |     'TC-DASH-23: Account menu opens and exposes the account page link',
  238 |     { tag: ['@dashboard', '@positive', '@navigation'] },
  239 |     async ({ page }) => {
  240 |       const account = new AccountPage(page);
  241 |       await account.openAccountMenu();
  242 |       await expect(account.accountDropdownProfileLink).toBeVisible();
  243 |       await expect(account.accountDropdownProfileLink).toHaveAttribute('href', '/akun');
  244 |     }
  245 |   );
  246 | });
  247 | 
  248 | test.describe('Dashboard Feature - Negative Test Cases', () => {
  249 |   test.beforeEach(async ({ page }) => {
  250 |     await page.goto('/beranda', { waitUntil: 'domcontentloaded' });
  251 |     await expect(page.getByRole('heading', { name: /Halo,/ })).toBeVisible();
  252 |   });
  253 | 
  254 |   test(
  255 |     'TC-DASH-24: Mission progress value stays within the valid progress range',
  256 |     { tag: ['@dashboard', '@negative', '@validation'] },
  257 |     async ({ page }) => {
  258 |       const dashboard = new DashboardPage(page);
  259 |       const currentValue = Number(await dashboard.missionProgressBar.getAttribute('aria-valuenow'));
  260 |       const maximumValue = Number(await dashboard.missionProgressBar.getAttribute('aria-valuemax'));
  261 |       expect(Number.isFinite(currentValue)).toBe(true);
  262 |       expect(Number.isFinite(maximumValue)).toBe(true);
  263 |       expect(currentValue).toBeGreaterThanOrEqual(0);
  264 |       expect(currentValue).toBeLessThanOrEqual(maximumValue);
  265 |     }
  266 |   );
  267 | 
  268 |   test(
  269 |     'TC-DASH-25: Accuracy panel explains that results need answered questions',
  270 |     { tag: ['@dashboard', '@negative', '@empty-state'] },
  271 |     async ({ page }) => {
  272 |       const dashboard = new DashboardPage(page);
  273 |       await expect(dashboard.accuracyHeading).toBeVisible();
> 274 |       await expect(page.getByText(/Muncul setelah kamu menjawab soal pertama/)).toBeVisible();
      |                                                                                 ^ Error: expect(locator).toBeVisible() failed
  275 |     }
  276 |   );
  277 | 
  278 |   test(
  279 |     'TC-DASH-26: Score prediction is withheld until enough mission data is available',
  280 |     { tag: ['@dashboard', '@negative', '@empty-state'] },
  281 |     async ({ page }) => {
  282 |       const dashboard = new DashboardPage(page);
  283 |       await expect(dashboard.predictedScoreHeading).toBeVisible();
  284 |       await expect(page.getByText(/Jawab minimal 3 soal misi di tiap subtes/)).toBeVisible();
  285 |     }
  286 |   );
  287 | 
  288 |   test(
  289 |     'TC-DASH-27: Dashboard load does not raise uncaught JavaScript errors',
  290 |     { tag: ['@dashboard', '@negative', '@runtime'] },
  291 |     async ({ page }) => {
  292 |       const runtimeErrors: string[] = [];
  293 |       page.on('pageerror', error => runtimeErrors.push(error.message));
  294 |       await page.reload({ waitUntil: 'domcontentloaded' });
  295 |       await expect(page.getByRole('heading', { name: /Halo,/ })).toBeVisible();
  296 |       expect(runtimeErrors).toEqual([]);
  297 |     }
  298 |   );
  299 | 
  300 |   test(
  301 |     'TC-DASH-30: Dashboard remains usable on a 375px mobile viewport without horizontal overflow',
  302 |     { tag: ['@dashboard', '@negative', '@responsive'] },
  303 |     async ({ page }) => {
  304 |       await page.setViewportSize({ width: 375, height: 667 });
  305 |       const hasNoHorizontalOverflow = await page.evaluate(
  306 |         () => document.documentElement.scrollWidth <= document.documentElement.clientWidth
  307 |       );
  308 |       expect(hasNoHorizontalOverflow).toBe(true);
  309 |     }
  310 |   );
  311 | });
  312 | 
  313 | test.describe('Dashboard Feature - Unauthenticated Negative Test Cases', () => {
  314 |   test.use({ storageState: EMPTY_STORAGE_STATE });
  315 | 
  316 |   test(
  317 |     'TC-DASH-28: Guest is redirected from the dashboard to sign-in with its return path',
  318 |     { tag: ['@dashboard', '@negative', '@auth', '@guard'] },
  319 |     async ({ page }) => {
  320 |       await page.goto('/beranda', { waitUntil: 'domcontentloaded' });
  321 |       await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=%2Fberanda$/);
  322 |       await expect(page.getByRole('heading', { name: 'Masuk ke akunmu' })).toBeVisible();
  323 |     }
  324 |   );
  325 | 
  326 |   test(
  327 |     'TC-DASH-29: Guest cannot see personalized dashboard content or mission actions',
  328 |     { tag: ['@dashboard', '@negative', '@auth', '@guard'] },
  329 |     async ({ page }) => {
  330 |       await page.goto('/beranda', { waitUntil: 'domcontentloaded' });
  331 |       await expect(page.getByRole('heading', { name: 'Masuk ke akunmu' })).toBeVisible();
  332 |       await expect(page.getByRole('heading', { name: /Halo,/ })).toHaveCount(0);
  333 |       await expect(page.getByRole('button', { name: 'Mulai misi' })).toHaveCount(0);
  334 |     }
  335 |   );
  336 | });
  337 | 
```