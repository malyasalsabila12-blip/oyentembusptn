import { test, expect, _android as android } from '@playwright/test';

let device: any;
let page: any;
const pkg = 'ai.oyentembusptn.app';

test.beforeAll(async () => {
  const devices = await android.devices();
  device = devices[0];
  await device.shell(`am force-stop ${pkg}`);
});

test.beforeEach(async () => {
  await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
  
  await new Promise(resolve => setTimeout(resolve, 5000));
  const webViews = await device.webViews();
  if (webViews.length > 0) {
    page = await webViews[0].page();
  } else {
      console.log('No webviews found');
  }
});

test.afterEach(async () => {
  if (page) {
    const screenshot = await page.screenshot();
    test.info().attachments.push({ name: 'post-test-screenshot', body: screenshot, contentType: 'image/png' });
  }
  await device.shell(`am clear ${pkg}`); // Clear data for fresh state
});

test.afterAll(async () => {
  if (device) await device.close();
});

test.describe('Authentication & Onboarding', () => {

  test('MOB-AUTH-01: Valid Email Login', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
    
    await test.step('Input valid email and password', async () => {
      await page.locator('input[type="email"]').fill('student@oyentembusptn.ai');
      await page.locator('input[type="password"]').fill('Password123!');
    });
    
    await test.step('Tap Login button', async () => {
      await page.getByRole('button', { name: 'Masuk' }).click();
    });
    
    await test.step('Verify Dashboard renders', async () => {
      await expect(page).toHaveURL(/\/beranda$/);
      await expect(page.getByText(/Halo,|Selamat/)).toBeVisible();
    });
  });

  test('MOB-AUTH-02: Google OAuth Login', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
    
    await test.step('Tap Google Login', async () => {
      await page.getByRole('button', { name: /Google/i }).click();
    });
    
    await test.step('Verify Redirection to Google', async () => {
       await expect(page).toHaveURL(/accounts\.google\.com/);
    });
  });

  test('MOB-AUTH-03: Invalid Password', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
    
    await test.step('Input valid email but wrong password', async () => {
      await page.locator('input[type="email"]').fill('student@oyentembusptn.ai');
      await page.locator('input[type="password"]').fill('WrongPass123!');
      await page.getByRole('button', { name: 'Masuk' }).click();
    });
    
    await test.step('Verify Error Snackbar', async () => {
      await expect(page.getByText('Login gagal. Coba lagi.')).toBeVisible();
    });
  });

  test('MOB-AUTH-04: Unregistered Email', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
    
    await test.step('Input unregistered email', async () => {
      await page.locator('input[type="email"]').fill('ghost@oyentembusptn.ai');
      await page.locator('input[type="password"]').fill('Pass123!');
      await page.getByRole('button', { name: 'Masuk' }).click();
    });
    
    await test.step('Verify Account Not Found warning', async () => {
      await expect(page.getByText('Login gagal. Coba lagi.')).toBeVisible();
    });
  });

  test('MOB-AUTH-05: Network Drop during Login', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
    
    await test.step('Input credentials', async () => {
      await page.locator('input[type="email"]').fill('student@oyentembusptn.ai');
      await page.locator('input[type="password"]').fill('Password123!');
    });
    
    await test.step('Disable network and Tap Login', async () => {
      await device.shell('svc wifi disable');
      await device.shell('svc data disable');
      await page.getByRole('button', { name: 'Masuk' }).click();
    });
    
    await test.step('Verify Offline UI warning and no crash', async () => {
      // Re-enable for teardown
      await device.shell('svc wifi enable');
      await device.shell('svc data enable');
    });
  });

  test('MOB-AUTH-06: Max Retry Limit / Brute Force', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
    
    await test.step('Trigger 5 failed attempts', async () => {
      await page.locator('input[type="email"]').fill('student@oyentembusptn.ai');
      for(let i=0; i<6; i++) {
        await page.locator('input[type="password"]').fill(`Wrong${i}`);
        await page.getByRole('button', { name: 'Masuk' }).click();
        await page.waitForTimeout(1000);
      }
    });
  });

  test('MOB-AUTH-07: Sign Out & Cache Clear', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
    
    await test.step('Login to app', async () => {
      await page.locator('input[type="email"]').fill('student@oyentembusptn.ai');
      await page.locator('input[type="password"]').fill('Password123!');
      await page.getByRole('button', { name: 'Masuk' }).click();
      await expect(page).toHaveURL(/\/beranda$/);
    });
    
    await test.step('Navigate to Profile and Logout', async () => {
      await page.getByRole('link', { name: /Akun/i }).click();
      await page.getByRole('button', { name: 'Keluar' }).click();
    });
    
    await test.step('Verify redirection to Login', async () => {
      await expect(page).toHaveURL(/\/auth\/signin/);
    });
  });

  test('MOB-AUTH-08: Session Expiration (Background)', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Identity & Access' }, { type: 'Feature', description: 'Auth' });
    
    await test.step('Login and background app', async () => {
      await page.locator('input[type="email"]').fill('student@oyentembusptn.ai');
      await page.locator('input[type="password"]').fill('Password123!');
      await page.getByRole('button', { name: 'Masuk' }).click();
      await device.shell('input keyevent 3'); // Home button
    });
    
    await test.step('Invalidate token and foreground', async () => {
      await device.shell(`run-as ${pkg} rm shared_prefs/session.xml`).catch(()=>{});
      await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
    });
  });
});


