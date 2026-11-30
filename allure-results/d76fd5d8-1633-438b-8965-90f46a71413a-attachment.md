# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\mobile\belajar.spec.ts >> Belajar (Study Modules) >> MOB-STU-03: Access Premium Module (Paywall)
- Location: tests\e2e\mobile\belajar.spec.ts:60:3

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
  20  |     await page.getByRole('link', { name: /Belajar/i }).click().catch(() => {});
  21  |   }
  22  | });
  23  | 
  24  | test.afterEach(async () => {
  25  |   if (page) {
  26  |     const screenshot = await page.screenshot();
  27  |     test.info().attachments.push({ name: 'belajar-state', body: screenshot, contentType: 'image/png' });
  28  |   }
  29  | });
  30  | 
  31  | test.describe('Belajar (Study Modules)', () => {
  32  | 
  33  |   test('MOB-STU-01: Read Text Material', async () => {
  34  |     test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
  35  |     
  36  |     await test.step('Select Text Chapter', async () => {
  37  |       await page.getByText('Penalaran Umum').click();
  38  |       await page.getByText('Bab 1: Logika Dasar').click(); 
  39  |     });
  40  |     
  41  |     await test.step('Verify Content Rendered', async () => {
  42  |        await expect(page).toHaveURL(/\/materi/);
  43  |     });
  44  |   });
  45  | 
  46  |   test('MOB-STU-02: Video Player Controls', async () => {
  47  |     test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
  48  |     
  49  |     await test.step('Select Video Chapter', async () => {
  50  |       await page.getByText('Matematika Dasar').click();
  51  |       await page.getByText('Video Pembahasan').click();
  52  |     });
  53  |     
  54  |     await test.step('Verify Video Player Controls', async () => {
  55  |       // Basic check for video element
  56  |        await expect(page.locator('video')).toBeVisible();
  57  |     });
  58  |   });
  59  | 
  60  |   test('MOB-STU-03: Access Premium Module (Paywall)', async () => {
  61  |     test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
  62  |     
  63  |     await test.step('Tap Premium Module on Free Account', async () => {
> 64  |       await page.getByText('Tryout Eksklusif (Premium)').click();
      |                  ^ TypeError: Cannot read properties of undefined (reading 'getByText')
  65  |     });
  66  |     
  67  |     await test.step('Verify Paywall Modal', async () => {
  68  |        await expect(page.getByText(/Upgrade/i)).toBeVisible();
  69  |     });
  70  |   });
  71  | 
  72  |   test('MOB-STU-04: Device Rotation on Video', async () => {
  73  |     test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
  74  |     
  75  |     await test.step('Open Video and Rotate', async () => {
  76  |       await page.getByText('Matematika Dasar').click();
  77  |       await page.getByText('Video Pembahasan').click();
  78  |       await device.shell('settings put system accelerometer_rotation 0');
  79  |       await device.shell('settings put system user_rotation 1'); // Landscape
  80  |     });
  81  |     
  82  |     await test.step('Verify Fullscreen', async () => {
  83  |        await expect(page.locator('video')).toBeVisible();
  84  |       // Teardown
  85  |       await device.shell('settings put system user_rotation 0'); // Portrait
  86  |       await device.shell('settings put system accelerometer_rotation 1');
  87  |     });
  88  |   });
  89  | 
  90  |   test('MOB-STU-05: Mark as Complete', async () => {
  91  |     test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
  92  |     
  93  |     await test.step('Finish module', async () => {
  94  |       await page.getByText('Penalaran Umum').click();
  95  |       await page.getByText('Bab 1: Logika Dasar').click(); 
  96  |       await page.getByRole('button', { name: /Selesai/i }).click();
  97  |     });
  98  |     
  99  |   });
  100 | 
  101 |   test('MOB-STU-06: Media Load Timeout', async () => {
  102 |     test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
  103 |     
  104 |     await test.step('Open Video', async () => {
  105 |       await page.getByText('Matematika Dasar').click();
  106 |       await page.getByText('Video Pembahasan').click();
  107 |     });
  108 |   });
  109 | 
  110 |   test('MOB-STU-07: App Killed While Studying', async () => {
  111 |     test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
  112 |     
  113 |     await test.step('Open Chapter and Kill App', async () => {
  114 |       await page.getByText('Penalaran Umum').click();
  115 |       await page.getByText('Bab 1: Logika Dasar').click(); 
  116 |       await device.shell(`am force-stop ${pkg}`);
  117 |     });
  118 |     
  119 |     await test.step('Reopen App and Verify Widget', async () => {
  120 |       await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
  121 |     });
  122 |   });
  123 | });
  124 | 
  125 | 
  126 | 
```