# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\tryout.spec.ts >> Tryout Feature - Test Cases >> TC-TRYOUT-12: Show-more control expands the archive and disappears when complete
- Location: tests\e2e\tryout.spec.ts:174:3

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByRole('main').getByRole('button', { name: /Tampilkan \d+ lagi/ })
Expected: 0
Received: 1
Timeout:  10000ms

Call log:
  - Expect "toHaveCount" getByRole('main').getByRole('button', { name: /Tampilkan \d+ lagi/ }) with timeout 10000ms
  - waiting for getByRole('main').getByRole('button', { name: /Tampilkan \d+ lagi/ })
    23 × locator resolved to 1 element
       - unexpected value "1"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner:
    - navigation "Utama" [ref=e3]:
      - link "Beranda" [ref=e4] [cursor=pointer]:
        - /url: /beranda
        - generic [ref=e5]: oyentembusptn.ai
      - button "Akun Malya Salsabila" [ref=e37]
      - button "Buka menu" [ref=e38]
  - main [ref=e40]:
    - generic [ref=e42]:
      - paragraph [ref=e43]: Tryout mingguan
      - heading "Satu tryout baru tiap minggu. Gratis." [level=1] [ref=e44]
      - paragraph [ref=e45]: Pilih yang sedang dibuka, kerjakan sekali duduk, lalu buka pembahasannya. Tryout yang sudah lewat tetap bisa dipakai latihan.
      - generic [ref=e46]:
        - tablist "Kategori tryout" [ref=e47]:
          - tab "Semua 36" [selected] [ref=e48]:
            - text: Semua
            - generic [ref=e49]: "36"
          - tab "SNBT 20" [ref=e50]:
            - text: SNBT
            - generic [ref=e51]: "20"
          - tab "TKA 13" [ref=e52]:
            - text: TKA
            - generic [ref=e53]: "13"
          - tab "SIMAK UI 3" [ref=e54]:
            - text: SIMAK UI
            - generic [ref=e55]: "3"
          - tab "UM UGM 1" [ref=e56]:
            - text: UM UGM
            - generic [ref=e57]: "1"
        - generic [ref=e58]:
          - generic [ref=e59]:
            - heading "Dibuka sekarang dan segera 1" [level=2] [ref=e60]:
              - text: Dibuka sekarang dan segera
              - generic [ref=e61]: "1"
            - article [ref=e63]:
              - generic [ref=e64]:
                - generic [ref=e65]:
                  - generic [ref=e66]: Sedang dibuka
                  - generic [ref=e68]: SNBT / UTBK
                - 'heading "Tryout Mingguan SNBT #42" [level=3] [ref=e72]'
                - paragraph [ref=e73]: "Tujuh bagian lengkap. Minggu ini fokus ke soal data: tabel, grafik, dan teks argumen yang panjang."
                - paragraph [ref=e74]:
                  - generic [ref=e75]: 26 Nov – 1 Des
                  - generic [ref=e79]: 1.318 peserta dari 50.000 kursi
              - generic [ref=e85]:
                - generic [ref=e86]:
                  - paragraph [ref=e87]: Ditutup dalam
                  - paragraph [ref=e88]: 2h 02j 24m
                - link "Kerjakan sekarang" [ref=e89] [cursor=pointer]:
                  - /url: /auth/signin?callbackUrl=%2Ftryout%2Fevents%2F335e0bf8-acd1-0256-9f8f-09aee534755e
          - generic [ref=e92]:
            - heading "Arsip 35" [level=2] [ref=e93]:
              - text: Arsip
              - generic [ref=e94]: "35"
            - list [ref=e95]:
              - listitem [ref=e96]:
                - generic [ref=e97]:
                  - paragraph [ref=e98]: "Tryout Mingguan SNBT #40"
                  - generic [ref=e99]: SNBT / UTBK
                - link "Kerjakan ulang" [ref=e104] [cursor=pointer]:
                  - /url: /auth/signin?callbackUrl=%2Ftryout%2Fevents%2F355e0f1e-a0f9-6d68-95a7-6276175d420a
              - listitem [ref=e105]:
                - generic [ref=e106]:
                  - paragraph [ref=e107]: "Tryout Mingguan TKA #17"
                  - generic [ref=e108]: TKA
                - link "Kerjakan ulang" [ref=e112] [cursor=pointer]:
                  - /url: /auth/signin?callbackUrl=%2Ftryout%2Fevents%2Fbaa58d75-213b-6787-9b9e-eaf2bb4788b2
              - listitem [ref=e113]:
                - generic [ref=e114]:
                  - paragraph [ref=e115]: "Tryout Mingguan TKA #16"
                  - generic [ref=e116]: TKA
                - link "Kerjakan ulang" [ref=e120] [cursor=pointer]:
                  - /url: /auth/signin?callbackUrl=%2Ftryout%2Fevents%2Fb9a58be2-9b4f-9d10-22ea-16f2165b8d6e
              - listitem [ref=e121]:
                - generic [ref=e122]:
                  - paragraph [ref=e123]: "Tryout Mingguan TKA #15"
                  - generic [ref=e124]: TKA
                - link "Lihat hasil" [ref=e128] [cursor=pointer]:
                  - /url: /auth/signin?callbackUrl=%2Ftryout%2Fb8a58a4f-2d12-fc75-95b7-763a891ebc06%2Fhasil
              - listitem [ref=e129]:
                - generic [ref=e130]:
                  - paragraph [ref=e131]: "Tryout Mingguan TKA #14"
                  - generic [ref=e132]: TKA
                - link "Lihat hasil" [ref=e136] [cursor=pointer]:
                  - /url: /auth/signin?callbackUrl=%2Ftryout%2Fb7a588bc-a727-31fe-1082-b942e432c0c2%2Fhasil
              - listitem [ref=e137]:
                - generic [ref=e138]:
                  - paragraph [ref=e139]: "Tryout Mingguan TKA #13"
                  - generic [ref=e140]: TKA
                - link "Lihat hasil" [ref=e144] [cursor=pointer]:
                  - /url: /auth/signin?callbackUrl=%2Ftryout%2Fb6a58729-38ea-9163-8e4f-164a56f5ef5a%2Fhasil
              - listitem [ref=e145]:
                - generic [ref=e146]:
                  - paragraph [ref=e147]: "Tryout Mingguan SNBT #39"
                  - generic [ref=e148]: SNBT / UTBK
                - link "Kerjakan ulang" [ref=e153] [cursor=pointer]:
                  - /url: /auth/signin?callbackUrl=%2Ftryout%2Fevents%2F2e513826-d3e5-6670-fdb4-5e566fbb330a
              - listitem [ref=e154]:
                - generic [ref=e155]:
                  - paragraph [ref=e156]: "Tryout Mingguan SNBT #38"
                  - generic [ref=e157]: SNBT / UTBK
                - link "Lihat hasil" [ref=e162] [cursor=pointer]:
                  - /url: /auth/signin?callbackUrl=%2Ftryout%2F2f5139b9-59d1-30e7-7680-095e14a72e4e%2Fhasil
            - button "Tampilkan 27 lagi" [active] [ref=e163]
    - generic [ref=e167]:
      - paragraph [ref=e168]: Cara kerjanya
      - heading "Tiga langkah, setiap minggu." [level=2] [ref=e169]
      - list [ref=e170]:
        - listitem [ref=e171]:
          - generic [ref=e172]: "01"
          - paragraph [ref=e173]: Buat akun
          - paragraph [ref=e174]: Cukup email atau akun Google. Tidak perlu kartu kredit untuk ikut tryout.
        - listitem [ref=e175]:
          - generic [ref=e176]: "02"
          - paragraph [ref=e177]: Kerjakan saat jadwal buka
          - paragraph [ref=e178]: Tiap tryout terbuka beberapa hari. Kerjakan sekali duduk; waktu per bagian berjalan seperti ujian sungguhan.
        - listitem [ref=e179]:
          - generic [ref=e180]: "03"
          - paragraph [ref=e181]: Baca hasilnya, bukan cuma angkanya
          - paragraph [ref=e182]: Skor per bagian, posisi di antara peserta lain, dan pembahasan tiap soal yang kamu jawab salah.
    - generic [ref=e185]:
      - generic [ref=e186]:
        - paragraph [ref=e187]: Isi satu tryout
        - heading "160 soal, 195 menit, tujuh bagian." [level=2] [ref=e188]
        - paragraph [ref=e189]: Urutan, jumlah soal, dan batas waktunya mengikuti format SNBT. Latihan stamina sama pentingnya dengan latihan soal.
      - list [ref=e190]:
        - listitem [ref=e191]:
          - generic [ref=e192]:
            - generic [ref=e193]: TPS
            - generic [ref=e194]: Penalaran Umum
          - generic [ref=e195]: 30 soal30 mnt
        - listitem [ref=e196]:
          - generic [ref=e197]:
            - generic [ref=e198]: TPS
            - generic [ref=e199]: Pengetahuan & Pemahaman Umum
          - generic [ref=e200]: 20 soal15 mnt
        - listitem [ref=e201]:
          - generic [ref=e202]:
            - generic [ref=e203]: TPS
            - generic [ref=e204]: Pemahaman Bacaan & Menulis
          - generic [ref=e205]: 20 soal25 mnt
        - listitem [ref=e206]:
          - generic [ref=e207]:
            - generic [ref=e208]: TPS
            - generic [ref=e209]: Pengetahuan Kuantitatif
          - generic [ref=e210]: 20 soal20 mnt
        - listitem [ref=e211]:
          - generic [ref=e212]:
            - generic [ref=e213]: Literasi
            - generic [ref=e214]: Bahasa Indonesia
          - generic [ref=e215]: 30 soal42,5 mnt
        - listitem [ref=e216]:
          - generic [ref=e217]:
            - generic [ref=e218]: Literasi
            - generic [ref=e219]: Bahasa Inggris
          - generic [ref=e220]: 20 soal20 mnt
        - listitem [ref=e221]:
          - generic [ref=e222]:
            - generic [ref=e223]: Literasi
            - generic [ref=e224]: Penalaran Matematika
          - generic [ref=e225]: 20 soal42,5 mnt
    - generic [ref=e227]:
      - paragraph [ref=e228]: Cara skor dihitung
      - heading "Skormu bisa dijelaskan, bukan kotak hitam." [level=2] [ref=e229]
      - paragraph [ref=e230]:
        - text: Kami memakai Item Response Theory (IRT), pendekatan yang sama dengan yang dipakai seleksi nasional.
        - link "Tonton penjelasan 30 detiknya" [ref=e231] [cursor=pointer]:
          - /url: /#video
        - text: .
      - generic [ref=e232]:
        - generic [ref=e233]:
          - paragraph [ref=e234]: Bobot tiap soal beda
          - paragraph [ref=e235]: Soal yang dijawab benar oleh sedikit peserta bernilai lebih tinggi. Bobot dihitung ulang dari jawaban semua peserta setelah tryout ditutup.
        - generic [ref=e236]:
          - paragraph [ref=e237]: Menebak tidak membantu
          - paragraph [ref=e238]: Pola jawaban yang benar di soal sulit tapi salah di soal mudah diberi bobot lebih kecil.
        - generic [ref=e239]:
          - paragraph [ref=e240]: Peringkat dari periode yang sama
          - paragraph [ref=e241]: Posisimu dibandingkan dengan peserta tryout yang sama, bukan dengan semua orang sepanjang waktu.
    - generic [ref=e244]:
      - generic [ref=e245]:
        - paragraph [ref=e246]: Tanya jawab
        - heading "Pertanyaan soal tryout" [level=2] [ref=e247]
        - paragraph [ref=e248]:
          - text: Tidak ketemu jawabannya?
          - link "Kirim pesan ke kami" [ref=e249] [cursor=pointer]:
            - /url: https://wa.me/
          - text: .
      - generic [ref=e250]:
        - group [ref=e251]:
          - generic "Berapa biaya ikut tryout?" [ref=e252] [cursor=pointer]
        - group [ref=e255]:
          - generic "Kapan tryout berikutnya dibuka?" [ref=e256] [cursor=pointer]
        - group [ref=e259]:
          - generic "Kalau terlewat, apakah masih bisa dikerjakan?" [ref=e260] [cursor=pointer]
        - group [ref=e263]:
          - generic "Apakah skornya sama dengan skor SNBT asli?" [ref=e264] [cursor=pointer]
        - group [ref=e267]:
          - generic "Perangkat apa yang dibutuhkan?" [ref=e268] [cursor=pointer]
  - contentinfo [ref=e271]:
    - generic [ref=e272]:
      - generic [ref=e273]:
        - link "oyentembusptn.ai" [ref=e274] [cursor=pointer]:
          - /url: /
        - paragraph [ref=e293]:
          - strong [ref=e294]: OYEN
          - text: ": Optimalkan Yang Engkau Niatkan, tembus PTN. Tryout tiap minggu, pembahasan yang bisa diputar ulang, dan skor yang dijelaskan cara hitungnya."
        - generic [ref=e295]:
          - link "Instagram" [ref=e296] [cursor=pointer]:
            - /url: https://www.instagram.com/oyentembusptn
          - link "TikTok" [ref=e301] [cursor=pointer]:
            - /url: https://www.tiktok.com/@oyentembusptn
          - link "X" [ref=e304] [cursor=pointer]:
            - /url: https://x.com/oyentembusptn
      - navigation "Produk" [ref=e307]:
        - paragraph [ref=e308]: Produk
        - link "Tryout mingguan" [ref=e309] [cursor=pointer]:
          - /url: /tryout/events
        - link "Video penjelasan" [ref=e310] [cursor=pointer]:
          - /url: /#video
        - link "Harga" [ref=e311] [cursor=pointer]:
          - /url: /pricing
        - link "Mulai gratis" [ref=e312] [cursor=pointer]:
          - /url: /daftar
        - link "Masuk" [ref=e313] [cursor=pointer]:
          - /url: /auth/signin
      - navigation "Yang diujikan" [ref=e314]:
        - paragraph [ref=e315]: Yang diujikan
        - link "Penalaran" [ref=e316] [cursor=pointer]:
          - /url: /materi/penalaran
        - link "Matematika & kuantitatif" [ref=e317] [cursor=pointer]:
          - /url: /materi/kuantitatif
        - link "Literasi Indonesia" [ref=e318] [cursor=pointer]:
          - /url: /materi/literasi-indonesia
        - link "Literasi Inggris" [ref=e319] [cursor=pointer]:
          - /url: /materi/literasi-inggris
        - link "TKA" [ref=e320] [cursor=pointer]:
          - /url: /materi/tka
      - navigation "Transparansi" [ref=e321]:
        - paragraph [ref=e322]: Transparansi
        - link "Cara skor dihitung" [ref=e323] [cursor=pointer]:
          - /url: /tryout/events#cara-hitung
        - link "Siapa penulis soal" [ref=e324] [cursor=pointer]:
          - /url: /tentang#penulis
        - link "Laporkan soal keliru" [ref=e325] [cursor=pointer]:
          - /url: /bantuan
      - navigation "Legal" [ref=e326]:
        - paragraph [ref=e327]: Legal
        - link "Kebijakan privasi" [ref=e328] [cursor=pointer]:
          - /url: /privacy
        - link "Syarat layanan" [ref=e329] [cursor=pointer]:
          - /url: /syarat
        - link "Pengembalian dana" [ref=e330] [cursor=pointer]:
          - /url: /pricing#faq
    - generic [ref=e331]:
      - paragraph [ref=e332]: © 2026 oyentembusptn.ai
      - paragraph [ref=e333]: Dibuat oleh alumni Fasilkom UI
  - alert [ref=e334]
```

# Test source

```ts
  85  |         await expect(tryout.categoryFilter(category)).toBeEnabled();
  86  |       }
  87  |     }
  88  |   );
  89  | 
  90  |   test(
  91  |     'TC-TRYOUT-05: Currently open weekly tryout is identified in the listing',
  92  |     { tag: ['@tryout', '@positive'] },
  93  |     async ({ page }) => {
  94  |       const tryout = new TryoutPage(page);
  95  |       await expect(tryout.activeStatus).toBeVisible();
  96  |       await expect(tryout.activeTryoutHeading).toBeVisible();
  97  |     }
  98  |   );
  99  | 
  100 |   test(
  101 |     'TC-TRYOUT-06: Active tryout shows its schedule and participant capacity',
  102 |     { tag: ['@tryout', '@positive'] },
  103 |     async ({ page }) => {
  104 |       const tryout = new TryoutPage(page);
  105 |       await expect(tryout.activeEventCard.getByText(/\d{1,2} \w+ – \d{1,2} \w+/)).toBeVisible();
  106 |       await expect(
  107 |         tryout.activeEventCard.getByText(/[\d.,]+ peserta dari [\d.,]+ kursi/)
  108 |       ).toBeVisible();
  109 |     }
  110 |   );
  111 | 
  112 |   test(
  113 |     'TC-TRYOUT-07: Start action keeps navigation scoped to the active tryout',
  114 |     { tag: ['@tryout', '@positive', '@navigation'] },
  115 |     async ({ page }) => {
  116 |       const tryout = new TryoutPage(page);
  117 |       await expect(tryout.startTryoutLink).toHaveAttribute(
  118 |         'href',
  119 |         /^\/auth\/signin\?callbackUrl=%2Ftryout%2Fevents%2F/
  120 |       );
  121 |     }
  122 |   );
  123 | 
  124 |   test(
  125 |     'TC-TRYOUT-08: Selecting SNBT displays SNBT tryout results',
  126 |     { tag: ['@tryout', '@positive', '@filter'] },
  127 |     async ({ page }) => {
  128 |       const tryout = new TryoutPage(page);
  129 |       await tryout.categoryFilter('SNBT').click();
  130 |       await expect(tryout.activeTryoutHeading).toBeVisible();
  131 |     }
  132 |   );
  133 | 
  134 |   test(
  135 |     'TC-TRYOUT-09: Selecting TKA scopes the archive and avoids a false open-event action',
  136 |     { tag: ['@tryout', '@negative', '@filter', '@empty-state'] },
  137 |     async ({ page }) => {
  138 |       const tryout = new TryoutPage(page);
  139 |       await tryout.categoryFilter('TKA').click();
  140 |       await expect(
  141 |         tryout.main.getByText(/Tryout Mingguan TKA #\d+/).first()
  142 |       ).toBeVisible();
  143 |       await expect(tryout.archiveHeading).toBeVisible();
  144 | 
  145 |       if (await tryout.emptyCategoryNotice.isVisible()) {
  146 |         await expect(tryout.startTryoutLink).toHaveCount(0);
  147 |       }
  148 |     }
  149 |   );
  150 | 
  151 |   test(
  152 |     'TC-TRYOUT-10: Selecting All restores the open weekly event',
  153 |     { tag: ['@tryout', '@positive', '@filter'] },
  154 |     async ({ page }) => {
  155 |       const tryout = new TryoutPage(page);
  156 |       await tryout.categoryFilter('TKA').click();
  157 |       await tryout.categoryFilter('Semua').click();
  158 |       await expect(tryout.activeStatus).toBeVisible();
  159 |       await expect(tryout.activeTryoutHeading).toBeVisible();
  160 |     }
  161 |   );
  162 | 
  163 |   test(
  164 |     'TC-TRYOUT-11: Archive section displays past tryout entries and actions',
  165 |     { tag: ['@tryout', '@positive'] },
  166 |     async ({ page }) => {
  167 |       const tryout = new TryoutPage(page);
  168 |       await expect(tryout.archiveHeading).toBeVisible();
  169 |       expect(await tryout.archiveEventTitles.count()).toBeGreaterThan(1);
  170 |       await expect(tryout.archiveActionLinks.first()).toBeVisible();
  171 |     }
  172 |   );
  173 | 
  174 |   test(
  175 |     'TC-TRYOUT-12: Show-more control expands the archive and disappears when complete',
  176 |     { tag: ['@tryout', '@positive', '@negative', '@pagination'] },
  177 |     async ({ page }) => {
  178 |       const tryout = new TryoutPage(page);
  179 |       const initialCount = await tryout.archiveEventTitles.count();
  180 |       await expect(tryout.showMoreArchiveButton).toBeVisible();
  181 |       await tryout.showMoreArchiveButton.click();
  182 |       await expect
  183 |         .poll(async () => tryout.archiveEventTitles.count())
  184 |         .toBeGreaterThan(initialCount);
> 185 |       await expect(tryout.showMoreArchiveButton).toHaveCount(0);
      |                                                  ^ Error: expect(locator).toHaveCount(expected) failed
  186 |     }
  187 |   );
  188 | 
  189 |   test(
  190 |     'TC-TRYOUT-13: Active tryout details can be opened from its event destination',
  191 |     { tag: ['@tryout', '@positive', '@navigation'] },
  192 |     async ({ page }) => {
  193 |       const tryout = new TryoutPage(page);
  194 |       await openActiveTryoutDetails(page, tryout);
  195 |       await expect(tryout.eventDetailHeading).toContainText('Tryout Mingguan SNBT');
  196 |     }
  197 |   );
  198 | 
  199 |   test(
  200 |     'TC-TRYOUT-14: Event detail shows the total questions and duration',
  201 |     { tag: ['@tryout', '@positive'] },
  202 |     async ({ page }) => {
  203 |       const tryout = new TryoutPage(page);
  204 |       await openActiveTryoutDetails(page, tryout);
  205 |       await expect(page.getByText('160', { exact: true })).toBeVisible();
  206 |       await expect(page.getByText('3 jam 15 menit', { exact: true })).toBeVisible();
  207 |     }
  208 |   );
  209 | 
  210 |   test(
  211 |     'TC-TRYOUT-15: Event schedule contains all seven subtests',
  212 |     { tag: ['@tryout', '@positive'] },
  213 |     async ({ page }) => {
  214 |       const tryout = new TryoutPage(page);
  215 |       await openActiveTryoutDetails(page, tryout);
  216 |       await expect(tryout.eventScheduleRows).toHaveCount(7);
  217 |       await expect(tryout.eventScheduleRows.first()).toContainText('Penalaran Umum');
  218 |       await expect(tryout.eventScheduleRows.last()).toContainText('Penalaran Matematika');
  219 |     }
  220 |   );
  221 | 
  222 |   test(
  223 |     'TC-TRYOUT-16: Event detail explains timers and closed-subtest behavior',
  224 |     { tag: ['@tryout', '@positive'] },
  225 |     async ({ page }) => {
  226 |       const tryout = new TryoutPage(page);
  227 |       await openActiveTryoutDetails(page, tryout);
  228 |       await expect(tryout.timerRules).toBeVisible();
  229 |       await expect(page.getByText(/Subtes yang sudah ditutup tidak bisa dibuka lagi/)).toBeVisible();
  230 |     }
  231 |   );
  232 | 
  233 |   test(
  234 |     'TC-TRYOUT-17: Event detail provides a route back to the tryout listing',
  235 |     { tag: ['@tryout', '@positive', '@navigation'] },
  236 |     async ({ page }) => {
  237 |       const tryout = new TryoutPage(page);
  238 |       await openActiveTryoutDetails(page, tryout);
  239 |       await expect(tryout.eventDetailBackLink).toHaveAttribute('href', '/tryout/events');
  240 |       await tryout.eventDetailBackLink.click();
  241 |       await expect(page).toHaveURL(/\/tryout\/events$/);
  242 |       await expect(tryout.listingHeading).toBeVisible();
  243 |     }
  244 |   );
  245 | 
  246 |   test(
  247 |     'TC-TRYOUT-18: Listing explains the three steps for taking a tryout',
  248 |     { tag: ['@tryout', '@positive'] },
  249 |     async ({ page }) => {
  250 |       const tryout = new TryoutPage(page);
  251 |       await expect(tryout.stepsHeading).toBeVisible();
  252 |       for (const step of ['Buat akun', 'Kerjakan saat jadwal buka', 'Baca hasilnya, bukan cuma angkanya']) {
  253 |         await expect(page.getByText(step, { exact: true })).toBeVisible();
  254 |       }
  255 |     }
  256 |   );
  257 | 
  258 |   test(
  259 |     'TC-TRYOUT-19: Listing describes the 160-question seven-part exam format',
  260 |     { tag: ['@tryout', '@positive'] },
  261 |     async ({ page }) => {
  262 |       const tryout = new TryoutPage(page);
  263 |       await expect(tryout.formatHeading).toBeVisible();
  264 |       for (const subject of [
  265 |         'Penalaran Umum',
  266 |         'Pengetahuan & Pemahaman Umum',
  267 |         'Pemahaman Bacaan & Menulis',
  268 |         'Pengetahuan Kuantitatif',
  269 |         'Bahasa Indonesia',
  270 |         'Bahasa Inggris',
  271 |         'Penalaran Matematika',
  272 |       ]) {
  273 |         await expect(page.getByText(subject, { exact: true })).toBeVisible();
  274 |       }
  275 |     }
  276 |   );
  277 | 
  278 |   test(
  279 |     'TC-TRYOUT-20: Score explanation describes IRT and its scoring factors',
  280 |     { tag: ['@tryout', '@positive'] },
  281 |     async ({ page }) => {
  282 |       const tryout = new TryoutPage(page);
  283 |       await expect(tryout.scoreHeading).toBeVisible();
  284 |       await expect(page.getByText(/Item Response Theory \(IRT\)/)).toBeVisible();
  285 |       await expect(page.getByText('Bobot tiap soal beda', { exact: true })).toBeVisible();
```