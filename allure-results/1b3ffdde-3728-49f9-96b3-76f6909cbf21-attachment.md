# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\mobile\auth.spec.ts >> Authentication & Onboarding >> MOB-AUTH-05: Network Drop during Login
- Location: tests\e2e\mobile\auth.spec.ts:97:3

# Error details

```
TypeError: Cannot read properties of undefined (reading 'locator')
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
  10  |   await device.shell(`am force-stop ${pkg}`);
  11  | });
  12  | 
  13  | test.beforeEach(async () => {
  14  |   await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
  15  |   
  16  |   await new Promise(resolve => setTimeout(resolve, 5000));
  17  |   const webViews = await device.webViews();
  18  |   if (webViews.length > 0) {
  19  |     page = await webViews[0].page();
  20  |   } else {
  21  |       console.log('No webviews found');
  22  |   }
  23  | });
  24  | 
  25  | test.afterEach(async () => {
  26  |   if (page) {
  27  |     const screenshot = await page.screenshot();
  28  |     test.info().attachments.push({ name: 'post-test-screenshot', body: screenshot, contentType: 'image/png' });
  29  |   }
  30  |   await device.shell(`am clear ${pkg}`); // Clear data for fresh state
  31  | });
  32  | 
  33  | test.afterAll(async () => {
  34  |   if (device) await device.close();
  35  | });
  36  | 
  37  | test.describe('Authentication & Onboarding', () => {
  38  | 
  39  |   test('MOB-AUTH-01: Valid Email Login', async () => {
  40  |     test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
  41  |     
  42  |     await test.step('Input valid email and password', async () => {
  43  |       await page.locator('input[type="email"]').fill('student@oyentembusptn.ai');
  44  |       await page.locator('input[type="password"]').fill('Password123!');
  45  |     });
  46  |     
  47  |     await test.step('Tap Login button', async () => {
  48  |       await page.getByRole('button', { name: 'Masuk' }).click();
  49  |     });
  50  |     
  51  |     await test.step('Verify Dashboard renders', async () => {
  52  |       await expect(page).toHaveURL(/\/beranda$/);
  53  |       await expect(page.getByText(/Halo,|Selamat/)).toBeVisible();
  54  |     });
  55  |   });
  56  | 
  57  |   test('MOB-AUTH-02: Google OAuth Login', async () => {
  58  |     test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
  59  |     
  60  |     await test.step('Tap Google Login', async () => {
  61  |       await page.getByRole('button', { name: /Google/i }).click();
  62  |     });
  63  |     
  64  |     await test.step('Verify Redirection to Google', async () => {
  65  |        await expect(page).toHaveURL(/accounts\.google\.com/);
  66  |     });
  67  |   });
  68  | 
  69  |   test('MOB-AUTH-03: Invalid Password', async () => {
  70  |     test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
  71  |     
  72  |     await test.step('Input valid email but wrong password', async () => {
  73  |       await page.locator('input[type="email"]').fill('student@oyentembusptn.ai');
  74  |       await page.locator('input[type="password"]').fill('WrongPass123!');
  75  |       await page.getByRole('button', { name: 'Masuk' }).click();
  76  |     });
  77  |     
  78  |     await test.step('Verify Error Snackbar', async () => {
  79  |       await expect(page.getByText('Login gagal. Coba lagi.')).toBeVisible();
  80  |     });
  81  |   });
  82  | 
  83  |   test('MOB-AUTH-04: Unregistered Email', async () => {
  84  |     test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
  85  |     
  86  |     await test.step('Input unregistered email', async () => {
  87  |       await page.locator('input[type="email"]').fill('ghost@oyentembusptn.ai');
  88  |       await page.locator('input[type="password"]').fill('Pass123!');
  89  |       await page.getByRole('button', { name: 'Masuk' }).click();
  90  |     });
  91  |     
  92  |     await test.step('Verify Account Not Found warning', async () => {
  93  |       await expect(page.getByText('Login gagal. Coba lagi.')).toBeVisible();
  94  |     });
  95  |   });
  96  | 
  97  |   test('MOB-AUTH-05: Network Drop during Login', async () => {
  98  |     test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
  99  |     
  100 |     await test.step('Input credentials', async () => {
> 101 |       await page.locator('input[type="email"]').fill('student@oyentembusptn.ai');
      |                  ^ TypeError: Cannot read properties of undefined (reading 'locator')
  102 |       await page.locator('input[type="password"]').fill('Password123!');
  103 |     });
  104 |     
  105 |     await test.step('Disable network and Tap Login', async () => {
  106 |       await device.shell('svc wifi disable');
  107 |       await device.shell('svc data disable');
  108 |       await page.getByRole('button', { name: 'Masuk' }).click();
  109 |     });
  110 |     
  111 |     await test.step('Verify Offline UI warning and no crash', async () => {
  112 |       // Re-enable for teardown
  113 |       await device.shell('svc wifi enable');
  114 |       await device.shell('svc data enable');
  115 |     });
  116 |   });
  117 | 
  118 |   test('MOB-AUTH-06: Max Retry Limit / Brute Force', async () => {
  119 |     test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
  120 |     
  121 |     await test.step('Trigger 5 failed attempts', async () => {
  122 |       await page.locator('input[type="email"]').fill('student@oyentembusptn.ai');
  123 |       for(let i=0; i<6; i++) {
  124 |         await page.locator('input[type="password"]').fill(`Wrong${i}`);
  125 |         await page.getByRole('button', { name: 'Masuk' }).click();
  126 |         await page.waitForTimeout(1000);
  127 |       }
  128 |     });
  129 |   });
  130 | 
  131 |   test('MOB-AUTH-07: Sign Out & Cache Clear', async () => {
  132 |     test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
  133 |     
  134 |     await test.step('Login to app', async () => {
  135 |       await page.locator('input[type="email"]').fill('student@oyentembusptn.ai');
  136 |       await page.locator('input[type="password"]').fill('Password123!');
  137 |       await page.getByRole('button', { name: 'Masuk' }).click();
  138 |       await expect(page).toHaveURL(/\/beranda$/);
  139 |     });
  140 |     
  141 |     await test.step('Navigate to Profile and Logout', async () => {
  142 |       await page.getByRole('link', { name: /Akun/i }).click();
  143 |       await page.getByRole('button', { name: 'Keluar' }).click();
  144 |     });
  145 |     
  146 |     await test.step('Verify redirection to Login', async () => {
  147 |       await expect(page).toHaveURL(/\/auth\/signin/);
  148 |     });
  149 |   });
  150 | 
  151 |   test('MOB-AUTH-08: Session Expiration (Background)', async () => {
  152 |     test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
  153 |     
  154 |     await test.step('Login and background app', async () => {
  155 |       await page.locator('input[type="email"]').fill('student@oyentembusptn.ai');
  156 |       await page.locator('input[type="password"]').fill('Password123!');
  157 |       await page.getByRole('button', { name: 'Masuk' }).click();
  158 |       await device.shell('input keyevent 3'); // Home button
  159 |     });
  160 |     
  161 |     await test.step('Invalidate token and foreground', async () => {
  162 |       await device.shell(`run-as ${pkg} rm shared_prefs/session.xml`).catch(()=>{});
  163 |       await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
  164 |     });
  165 |   });
  166 | });
  167 | 
  168 | 
  169 | 
```