# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\mobile\tryout.spec.ts >> Tryout (Assessment Simulation) >> MOB-TO-03: Incomplete Submission Warning
- Location: tests\e2e\mobile\tryout.spec.ts:66:3

# Error details

```
TypeError: Cannot read properties of undefined (reading 'getByText')
```

# Test source

```ts
  1   | import { test, expect, _android as android } from '@playwright/test';
  2   | 
  3   | let device: any;
  4   | let page: any;
  5   | const pkg = 'ai.oyentembusptn.app';
  6   | 
  7   | test.beforeAll(async () => {
  8   |   const devices = await android.devices();
  9   |   device = devices[0];
  10  | });
  11  | 
  12  | test.beforeEach(async () => {
  13  |   await device.shell(`am force-stop ${pkg}`);
  14  |   await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
  15  |   
  16  |   await new Promise(resolve => setTimeout(resolve, 5000));
  17  |   const webViews = await device.webViews();
  18  |   if (webViews.length > 0) {
  19  |     page = await webViews[0].page();
  20  |     await page.getByRole('link', { name: /Tryout/i }).click().catch(() => {});
  21  |   }
  22  | });
  23  | 
  24  | test.afterEach(async () => {
  25  |   if (page) {
  26  |     const screenshot = await page.screenshot();
  27  |     test.info().attachments.push({ name: 'tryout-state', body: screenshot, contentType: 'image/png' });
  28  |   }
  29  | });
  30  | 
  31  | test.describe('Tryout (Assessment Simulation)', () => {
  32  | 
  33  |   test('MOB-TO-01: Complete Tryout Flow', async () => {
  34  |     test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
  35  |     
  36  |     await test.step('Start Tryout', async () => {
  37  |       await page.getByText('Tryout SNBT 1').click();
  38  |       await page.getByRole('button', { name: /Mulai/i }).click();
  39  |     });
  40  |     
  41  |     await test.step('Answer questions', async () => {
  42  |        await page.getByRole('radio').first().click();
  43  |        await page.getByRole('button', { name: /Lanjut/i }).click();
  44  |     });
  45  |     
  46  |     await test.step('Submit Tryout', async () => {
  47  |       await page.getByRole('button', { name: /Kumpulkan/i }).click();
  48  |       await page.getByRole('button', { name: /Ya/i }).click(); // Modal confirmation
  49  |       
  50  |       await expect(page).toHaveURL(/\/hasil/);
  51  |     });
  52  |   });
  53  | 
  54  |   test('MOB-TO-02: Navigation & Flagging', async () => {
  55  |     test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
  56  |     
  57  |     await test.step('Start Tryout and Flag Q2', async () => {
  58  |       await page.getByText('Tryout SNBT 1').click();
  59  |       await page.getByRole('button', { name: /Mulai/i }).click();
  60  |       
  61  |       await page.getByRole('button', { name: /Lanjut/i }).click(); // Go to Q2
  62  |       await page.getByRole('button', { name: /Ragu/i }).click(); // Flag it
  63  |     });
  64  |   });
  65  | 
  66  |   test('MOB-TO-03: Incomplete Submission Warning', async () => {
  67  |     test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
  68  |     
  69  |     await test.step('Start Tryout and submit early', async () => {
> 70  |       await page.getByText('Tryout SNBT 1').click();
      |                  ^ TypeError: Cannot read properties of undefined (reading 'getByText')
  71  |       await page.getByRole('button', { name: /Mulai/i }).click();
  72  |       await page.getByRole('button', { name: /Kumpulkan/i }).click();
  73  |     });
  74  |     
  75  |     await test.step('Verify Warning Modal', async () => {
  76  |       await expect(page.getByText('Masih ada soal yang belum dijawab!')).toBeVisible();
  77  |     });
  78  |   });
  79  | 
  80  |   test('MOB-TO-04: Timer Expiration', async () => {
  81  |     test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
  82  |     
  83  |     await test.step('Verify auto-submit on timer end', async () => {
  84  |        // Cannot easily trigger timer expiry externally in WebView without exposing a dev method
  85  |     });
  86  |   });
  87  | 
  88  |   test('MOB-TO-05: Background Timer Sync', async () => {
  89  |     test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
  90  |     
  91  |     await test.step('Start Tryout and read timer', async () => {
  92  |       await page.getByText('Tryout SNBT 1').click();
  93  |       await page.getByRole('button', { name: /Mulai/i }).click();
  94  |     });
  95  |     
  96  |     await test.step('Background and Foreground', async () => {
  97  |       await device.shell('input keyevent 3'); // Home
  98  |       await new Promise(r => setTimeout(r, 2000));
  99  |       await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
  100 |     });
  101 |     
  102 |   });
  103 | 
  104 |   test('MOB-TO-06: Offline Answer Submission', async () => {
  105 |     test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
  106 |     
  107 |     await test.step('Go offline and submit', async () => {
  108 |       await page.getByText('Tryout SNBT 1').click();
  109 |       await page.getByRole('button', { name: /Mulai/i }).click();
  110 |       
  111 |       await device.shell('svc wifi disable');
  112 |       await device.shell('svc data disable');
  113 |       
  114 |       await page.getByRole('button', { name: /Kumpulkan/i }).click();
  115 |     });
  116 |     
  117 |     await test.step('Verify offline cache logic', async () => {
  118 |       // Assuming a generic offline toast is shown
  119 |       await device.shell('svc wifi enable');
  120 |       await device.shell('svc data enable');
  121 |     });
  122 |   });
  123 | 
  124 |   test('MOB-TO-07: Retake One-Time Tryout', async () => {
  125 |     test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
  126 |     
  127 |     await test.step('Tap Finished Tryout', async () => {
  128 |       await page.getByText('Tryout SNBT (Selesai)').click(); 
  129 |     });
  130 |     
  131 |     await test.step('Verify Start is Disabled or Changed', async () => {
  132 |       await expect(page.getByRole('button', { name: /Lihat Pembahasan/i })).toBeVisible();
  133 |     });
  134 |   });
  135 | 
  136 |   test('MOB-TO-08: Review Mode Analytics', async () => {
  137 |     test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
  138 |     
  139 |     await test.step('Open Review Mode', async () => {
  140 |       await page.getByText('Tryout SNBT (Selesai)').click(); 
  141 |       await page.getByRole('button', { name: /Lihat Pembahasan/i }).click();
  142 |     });
  143 |     
  144 |   });
  145 | });
  146 | 
  147 | 
  148 | 
```