# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\belajar.spec.ts >> Belajar Feature - Test Cases >> Flashcards >> TC-BELAJAR-11: All five flashcard decks and their card counts are available
- Location: tests\e2e\belajar.spec.ts:133:5

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByRole('main').getByRole('button').filter({ hasText: /\d+ kartu/ })
Expected: 5
Received: 6
Timeout:  10000ms

Call log:
  - Expect "toHaveCount" getByRole('main').getByRole('button').filter({ hasText: /\d+ kartu/ }) with timeout 10000ms
  - waiting for getByRole('main').getByRole('button').filter({ hasText: /\d+ kartu/ })
    7 × locator resolved to 0 elements
      - unexpected value "0"
    16 × locator resolved to 6 elements
       - unexpected value "6"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner:
    - navigation "Utama" [ref=e3]:
      - link "Beranda" [ref=e4] [cursor=pointer]:
        - /url: /beranda
        - generic [ref=e5]: oyentembusptn.ai
      - link "Beranda" [ref=e36] [cursor=pointer]:
        - /url: /beranda
      - link "Tutor Oyen" [ref=e39] [cursor=pointer]:
        - /url: /tutor
      - link "Tryout" [ref=e42] [cursor=pointer]:
        - /url: /tryout/events
      - button "Belajar" [ref=e46]
      - link "Premium" [ref=e51] [cursor=pointer]:
        - /url: /pricing
      - button "Mode gelap" [ref=e56]
      - link "Download" [ref=e59] [cursor=pointer]:
        - /url: /unduh
      - button "Akun Malya Salsabila" [ref=e61]
  - main [ref=e62]:
    - generic [ref=e63]:
      - paragraph [ref=e64]: Flashcard
      - heading "Hafalan yang nempel." [level=1] [ref=e65]
      - paragraph [ref=e66]: Kartu diulang pas kamu hampir lupa. Yang susah muncul lagi besok, yang gampang baru beberapa hari lagi. Sepuluh menit sehari sudah cukup.
      - generic [ref=e93]:
        - generic [ref=e94]:
          - term [ref=e95]: Diulang hari ini
          - definition [ref=e96]: "0"
        - generic [ref=e97]:
          - term [ref=e98]: Jatuh tempo
          - definition [ref=e99]: "0"
        - generic [ref=e100]:
          - term [ref=e101]: Dikuasai
          - definition [ref=e102]:
            - text: "0"
            - generic [ref=e103]: /155
      - list [ref=e104]:
        - listitem [ref=e105]:
          - button "Dari soal yang salah 1 kartu Soal yang pernah kamu jawab salah, jadi kartu. Ikut berubah tiap kamu menjawab di Latihan atau Beranda. 0 jatuh tempo 1 baru 0% dikuasai Mulai 1 kartu" [ref=e106]:
            - generic [ref=e107]:
              - generic [ref=e112]: Dari soal yang salah
              - generic [ref=e113]: 1 kartu
            - generic [ref=e114]: Soal yang pernah kamu jawab salah, jadi kartu. Ikut berubah tiap kamu menjawab di Latihan atau Beranda.
            - generic [ref=e115]:
              - generic [ref=e116]: 0 jatuh tempo
              - generic [ref=e117]: 1 baru
            - generic [ref=e118]: 0% dikuasai
            - generic [ref=e121]: Mulai 1 kartu
        - listitem [ref=e124]:
          - 'button "Kunci pola 18 kartu Satu kartu per pola soal: nama pola di depan, langkah yang memecahkannya di belakang. 0 jatuh tempo 18 baru 0% dikuasai Mulai 18 kartu" [ref=e125]':
            - generic [ref=e126]:
              - generic [ref=e131]: Kunci pola
              - generic [ref=e132]: 18 kartu
            - generic [ref=e133]: "Satu kartu per pola soal: nama pola di depan, langkah yang memecahkannya di belakang."
            - generic [ref=e134]:
              - generic [ref=e135]: 0 jatuh tempo
              - generic [ref=e136]: 18 baru
            - generic [ref=e137]: 0% dikuasai
            - generic [ref=e140]: Mulai 18 kartu
        - listitem [ref=e143]:
          - 'button "Rumus matematika 37 kartu Rumus dan fakta inti PK & PM: persen, statistika, eksponen, logaritma, barisan, peluang, geometri. 0 jatuh tempo 37 baru 0% dikuasai Mulai 20 kartu" [ref=e144]':
            - generic [ref=e145]:
              - generic [ref=e149]: Rumus matematika
              - generic [ref=e150]: 37 kartu
            - generic [ref=e151]: "Rumus dan fakta inti PK & PM: persen, statistika, eksponen, logaritma, barisan, peluang, geometri."
            - generic [ref=e152]:
              - generic [ref=e153]: 0 jatuh tempo
              - generic [ref=e154]: 37 baru
            - generic [ref=e155]: 0% dikuasai
            - generic [ref=e158]: Mulai 20 kartu
        - listitem [ref=e161]:
          - button "Kosakata Indonesia 41 kartu Makna, sinonim, antonim, dan bentuk baku KBBI yang sering keluar di PPU & PBM. 0 jatuh tempo 41 baru 0% dikuasai Mulai 20 kartu" [ref=e162]:
            - generic [ref=e163]:
              - generic [ref=e168]: Kosakata Indonesia
              - generic [ref=e169]: 41 kartu
            - generic [ref=e170]: Makna, sinonim, antonim, dan bentuk baku KBBI yang sering keluar di PPU & PBM.
            - generic [ref=e171]:
              - generic [ref=e172]: 0 jatuh tempo
              - generic [ref=e173]: 41 baru
            - generic [ref=e174]: 0% dikuasai
            - generic [ref=e177]: Mulai 20 kartu
        - listitem [ref=e180]:
          - button "English vocabulary 41 kartu Kata akademik yang sering muncul di teks LBE, dengan arti dan contoh kalimat. 0 jatuh tempo 41 baru 0% dikuasai Mulai 20 kartu" [ref=e181]:
            - generic [ref=e182]:
              - generic [ref=e188]: English vocabulary
              - generic [ref=e189]: 41 kartu
            - generic [ref=e190]: Kata akademik yang sering muncul di teks LBE, dengan arti dan contoh kalimat.
            - generic [ref=e191]:
              - generic [ref=e192]: 0 jatuh tempo
              - generic [ref=e193]: 41 baru
            - generic [ref=e194]: 0% dikuasai
            - generic [ref=e197]: Mulai 20 kartu
        - listitem [ref=e200]:
          - button "Logika 17 kartu Implikasi, kontraposisi, ingkaran, kuantor, dan aturan silogisme untuk PU. 0 jatuh tempo 17 baru 0% dikuasai Mulai 17 kartu" [ref=e201]:
            - generic [ref=e202]:
              - generic [ref=e209]: Logika
              - generic [ref=e210]: 17 kartu
            - generic [ref=e211]: Implikasi, kontraposisi, ingkaran, kuantor, dan aturan silogisme untuk PU.
            - generic [ref=e212]:
              - generic [ref=e213]: 0 jatuh tempo
              - generic [ref=e214]: 17 baru
            - generic [ref=e215]: 0% dikuasai
            - generic [ref=e218]: Mulai 17 kartu
      - paragraph [ref=e221]: Kartu dianggap dikuasai kalau jadwal ulangnya sudah seminggu atau lebih. Progres tersimpan di perangkat ini.
  - contentinfo [ref=e222]:
    - generic [ref=e223]:
      - generic [ref=e224]:
        - link "oyentembusptn.ai" [ref=e225] [cursor=pointer]:
          - /url: /
        - paragraph [ref=e244]:
          - strong [ref=e245]: OYEN
          - text: ": Optimalkan Yang Engkau Niatkan, tembus PTN. Tryout tiap minggu, pembahasan yang bisa diputar ulang, dan skor yang dijelaskan cara hitungnya."
        - generic [ref=e246]:
          - link "Instagram" [ref=e247] [cursor=pointer]:
            - /url: https://www.instagram.com/oyentembusptn
          - link "TikTok" [ref=e252] [cursor=pointer]:
            - /url: https://www.tiktok.com/@oyentembusptn
          - link "X" [ref=e255] [cursor=pointer]:
            - /url: https://x.com/oyentembusptn
      - navigation "Produk" [ref=e258]:
        - paragraph [ref=e259]: Produk
        - link "Tryout mingguan" [ref=e260] [cursor=pointer]:
          - /url: /tryout/events
        - link "Video penjelasan" [ref=e261] [cursor=pointer]:
          - /url: /#video
        - link "Harga" [ref=e262] [cursor=pointer]:
          - /url: /pricing
        - link "Mulai gratis" [ref=e263] [cursor=pointer]:
          - /url: /daftar
        - link "Masuk" [ref=e264] [cursor=pointer]:
          - /url: /auth/signin
      - navigation "Yang diujikan" [ref=e265]:
        - paragraph [ref=e266]: Yang diujikan
        - link "Penalaran" [ref=e267] [cursor=pointer]:
          - /url: /materi/penalaran
        - link "Matematika & kuantitatif" [ref=e268] [cursor=pointer]:
          - /url: /materi/kuantitatif
        - link "Literasi Indonesia" [ref=e269] [cursor=pointer]:
          - /url: /materi/literasi-indonesia
        - link "Literasi Inggris" [ref=e270] [cursor=pointer]:
          - /url: /materi/literasi-inggris
        - link "TKA" [ref=e271] [cursor=pointer]:
          - /url: /materi/tka
      - navigation "Transparansi" [ref=e272]:
        - paragraph [ref=e273]: Transparansi
        - link "Cara skor dihitung" [ref=e274] [cursor=pointer]:
          - /url: /tryout/events#cara-hitung
        - link "Siapa penulis soal" [ref=e275] [cursor=pointer]:
          - /url: /tentang#penulis
        - link "Laporkan soal keliru" [ref=e276] [cursor=pointer]:
          - /url: /bantuan
      - navigation "Legal" [ref=e277]:
        - paragraph [ref=e278]: Legal
        - link "Kebijakan privasi" [ref=e279] [cursor=pointer]:
          - /url: /privacy
        - link "Syarat layanan" [ref=e280] [cursor=pointer]:
          - /url: /syarat
        - link "Pengembalian dana" [ref=e281] [cursor=pointer]:
          - /url: /pricing#faq
    - generic [ref=e282]:
      - paragraph [ref=e283]: © 2026 oyentembusptn.ai
      - paragraph [ref=e284]: Dibuat oleh alumni Fasilkom UI
  - alert [ref=e285]
```

# Test source

```ts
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
  63  |         await expect(belajar.main.getByRole('heading', { name: 'Rata-rata & jumlah data' })).toBeVisible();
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
> 138 |         await expect(belajar.flashcardDecks).toHaveCount(5);
      |                                              ^ Error: expect(locator).toHaveCount(expected) failed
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
  164 |       async ({ page }) => {
  165 |         const belajar = new BelajarPage(page);
  166 |         await belajar.flashcardDeck('Kunci pola').click();
  167 |         await expect(
  168 |           belajar.main.getByText('Rata-rata & jumlah data', { exact: true }).first()
  169 |         ).toBeVisible();
  170 |         await expect(
  171 |           belajar.main.locator('button').filter({ hasText: 'Lihat jawaban' })
  172 |         ).toBeVisible();
  173 |         await expect(belajar.main.getByRole('button', { name: /^1\s+Lagi/ })).toHaveCount(0);
  174 |       }
  175 |     );
  176 | 
  177 |     test(
  178 |       'TC-BELAJAR-14: Revealing a flashcard exposes the four review ratings',
  179 |       { tag: ['@belajar', '@positive'] },
  180 |       async ({ page }) => {
  181 |         const belajar = new BelajarPage(page);
  182 |         await belajar.flashcardDeck('Kunci pola').click();
  183 |         const revealBtn = belajar.main.locator('button').filter({ hasText: 'Lihat jawaban' });
  184 |         await revealBtn.scrollIntoViewIfNeeded();
  185 |         await revealBtn.click();
  186 |         for (const rating of [/Lagi/i, /Susah/i, /Bisa/i, /Gampang/i]) {
  187 |           await expect(belajar.main.getByRole('button', { name: rating }).first()).toBeVisible();
  188 |         }
  189 |       }
  190 |     );
  191 |   });
  192 | 
  193 |   test.describe('Video explanations', () => {
  194 |     test.beforeEach(async ({ page }) => {
  195 |       await page.goto('/video', { waitUntil: 'domcontentloaded' });
  196 |     });
  197 | 
  198 |     test(
  199 |       'TC-BELAJAR-15: Video page explains its generated lesson format',
  200 |       { tag: ['@belajar', '@positive'] },
  201 |       async ({ page }) => {
  202 |         const belajar = new BelajarPage(page);
  203 |         await expect(page).toHaveTitle(/Video penjelasan \| oyentembusptn\.ai/);
  204 |         await expect(belajar.main.getByRole('heading', { name: 'Video singkat dari Oyen, khusus buat kamu' })).toBeVisible();
  205 |         await expect(page.getByText(/konsep, contoh dikerjakan, jebakan, kuis cepat/)).toBeVisible();
  206 |       }
  207 |     );
  208 | 
  209 |     test(
  210 |       'TC-BELAJAR-16: Video generation stays disabled with an empty topic',
  211 |       { tag: ['@belajar', '@negative', '@validation'] },
  212 |       async ({ page }) => {
  213 |         const belajar = new BelajarPage(page);
  214 |         await expect(belajar.videoTopicInput).toBeVisible();
  215 |         await expect(belajar.createVideoButton).toBeDisabled();
  216 |       }
  217 |     );
  218 | 
  219 |     test(
  220 |       'TC-BELAJAR-17: Entering a topic enables video generation without submitting it',
  221 |       { tag: ['@belajar', '@positive', '@validation'] },
  222 |       async ({ page }) => {
  223 |         const belajar = new BelajarPage(page);
  224 |         await belajar.videoTopicInput.pressSequentially('Jelaskan peluang dengan contoh sederhana');
  225 |         await expect(belajar.createVideoButton).toBeEnabled();
  226 |       }
  227 |     );
  228 | 
  229 |     test(
  230 |       'TC-BELAJAR-18: Suggested video topics are available',
  231 |       { tag: ['@belajar', '@positive'] },
  232 |       async ({ page }) => {
  233 |         for (const suggestion of [
  234 |           'Jelasin logaritma',
  235 |           'Trik cepat soal peluang',
  236 |           'Cara cepat diskon bertingkat',
  237 |           'Bedanya simpulan dan opini di bacaan',
  238 |         ]) {
```