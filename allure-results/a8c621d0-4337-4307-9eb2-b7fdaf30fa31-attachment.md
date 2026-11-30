# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\mobile\dashboard.spec.ts >> Dashboard & Navigation >> MOB-DASH-02: UI Rendering (Active User)
- Location: tests\e2e\mobile\dashboard.spec.ts:44:3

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
  20  |   }
  21  | });
  22  | 
  23  | test.afterEach(async () => {
  24  |   if (page) {
  25  |     const screenshot = await page.screenshot();
  26  |     test.info().attachments.push({ name: 'dashboard-state', body: screenshot, contentType: 'image/png' });
  27  |   }
  28  | });
  29  | 
  30  | test.describe('Dashboard & Navigation', () => {
  31  | 
  32  |   test('MOB-DASH-01: UI Rendering (New User)', async () => {
  33  |     test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
  34  |     
  35  |     await test.step('Verify Progress Bar is 0%', async () => {
  36  |       await expect(page.getByText('0%')).toBeVisible();
  37  |     });
  38  |     
  39  |     await test.step('Verify Default Greeting', async () => {
  40  |       await expect(page.getByText(/Halo,|Selamat/)).toBeVisible();
  41  |     });
  42  |   });
  43  | 
  44  |   test('MOB-DASH-02: UI Rendering (Active User)', async () => {
  45  |     test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
  46  |     
  47  |     await test.step('Verify Activity Widgets are populated', async () => {
> 48  |        await expect(page.getByText('Aktivitas Terakhir')).toBeVisible();
      |                          ^ TypeError: Cannot read properties of undefined (reading 'getByText')
  49  |     });
  50  |   });
  51  | 
  52  |   test('MOB-DASH-03: Pull-to-Refresh', async () => {
  53  |     test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
  54  |     
  55  |     await test.step('Swipe down on Dashboard', async () => {
  56  |       await device.shell('input swipe 500 500 500 1500 50'); 
  57  |     });
  58  |     
  59  |     await test.step('Verify loading spinner and data update', async () => {
  60  |        await expect(page.getByText(/Halo,|Selamat/)).toBeVisible();
  61  |     });
  62  |   });
  63  | 
  64  |   test('MOB-DASH-04: Offline Mode Load', async () => {
  65  |     test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
  66  |     
  67  |     await test.step('Turn off internet and restart app', async () => {
  68  |       await device.shell('svc wifi disable');
  69  |       await device.shell('svc data disable');
  70  |       await device.shell(`am force-stop ${pkg}`);
  71  |       await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
  72  |     });
  73  |     
  74  |     await test.step('Verify Offline Banner', async () => {
  75  |        // Check for offline handling if implemented in PWA
  76  |       
  77  |       // Teardown
  78  |       await device.shell('svc wifi enable');
  79  |       await device.shell('svc data enable');
  80  |     });
  81  |   });
  82  | 
  83  |   test('MOB-DASH-05: Bottom Navigation Routing', async () => {
  84  |     test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
  85  |     
  86  |     await test.step('Tap through all tabs', async () => {
  87  |       await page.getByRole('link', { name: /Belajar/i }).click();
  88  |       await expect(page).toHaveURL(/\/belajar/);
  89  |       
  90  |       await page.getByRole('link', { name: /Tryout/i }).click();
  91  |       await expect(page).toHaveURL(/\/tryout/);
  92  |       
  93  |       await page.getByRole('link', { name: /Akun/i }).click();
  94  |       await expect(page).toHaveURL(/\/akun/);
  95  |       
  96  |       await page.getByRole('link', { name: /Beranda/i }).click();
  97  |       await expect(page).toHaveURL(/\/beranda/);
  98  |     });
  99  |   });
  100 | 
  101 |   test('MOB-DASH-06: OS Font Scaling', async () => {
  102 |     test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
  103 |     
  104 |     await test.step('Set OS font size to Max', async () => {
  105 |       await device.shell('settings put system font_scale 1.5');
  106 |       await device.shell(`am force-stop ${pkg}`);
  107 |       await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
  108 |     });
  109 |     
  110 |     await test.step('Verify UI does not break', async () => {
  111 |        await expect(page.getByRole('link', { name: /Belajar/i })).toBeVisible();
  112 |       // Teardown
  113 |       await device.shell('settings put system font_scale 1.0');
  114 |     });
  115 |   });
  116 | 
  117 |   test('MOB-DASH-07: Deep Link Interception', async () => {
  118 |     test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
  119 |     
  120 |     await test.step('Trigger Deep Link', async () => {
  121 |       await device.shell(`am start -W -a android.intent.action.VIEW -d "oyentembusptn://promo" ${pkg}`);
  122 |     });
  123 |   });
  124 | });
  125 | 
  126 | 
  127 | 
```