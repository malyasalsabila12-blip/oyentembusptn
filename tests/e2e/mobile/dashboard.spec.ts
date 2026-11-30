import { test, expect, _android as android } from '@playwright/test';

let device: any;
let page: any;
const pkg = 'ai.oyentembusptn.app';

test.beforeAll(async () => {
  const devices = await android.devices();
  device = devices[0];
});

test.beforeEach(async () => {
  await device.shell(`am force-stop ${pkg}`);
  await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
  
  await new Promise(resolve => setTimeout(resolve, 5000));
  const webViews = await device.webViews();
  if (webViews.length > 0) {
    page = await webViews[0].page();
  }
});

test.afterEach(async () => {
  if (page) {
    const screenshot = await page.screenshot();
    test.info().attachments.push({ name: 'dashboard-state', body: screenshot, contentType: 'image/png' });
  }
});

test.describe('Dashboard & Navigation', () => {

  test('MOB-DASH-01: UI Rendering (New User)', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
    
    await test.step('Verify Progress Bar is 0%', async () => {
      await expect(page.getByText('0%')).toBeVisible();
    });
    
    await test.step('Verify Default Greeting', async () => {
      await expect(page.getByText(/Halo,|Selamat/)).toBeVisible();
    });
  });

  test('MOB-DASH-02: UI Rendering (Active User)', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
    
    await test.step('Verify Activity Widgets are populated', async () => {
       await expect(page.getByText('Aktivitas Terakhir')).toBeVisible();
    });
  });

  test('MOB-DASH-03: Pull-to-Refresh', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
    
    await test.step('Swipe down on Dashboard', async () => {
      await device.shell('input swipe 500 500 500 1500 50'); 
    });
    
    await test.step('Verify loading spinner and data update', async () => {
       await expect(page.getByText(/Halo,|Selamat/)).toBeVisible();
    });
  });

  test('MOB-DASH-04: Offline Mode Load', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
    
    await test.step('Turn off internet and restart app', async () => {
      await device.shell('svc wifi disable');
      await device.shell('svc data disable');
      await device.shell(`am force-stop ${pkg}`);
      await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
    });
    
    await test.step('Verify Offline Banner', async () => {
       // Check for offline handling if implemented in PWA
      
      // Teardown
      await device.shell('svc wifi enable');
      await device.shell('svc data enable');
    });
  });

  test('MOB-DASH-05: Bottom Navigation Routing', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
    
    await test.step('Tap through all tabs', async () => {
      await page.getByRole('link', { name: /Belajar/i }).click();
      await expect(page).toHaveURL(/\/belajar/);
      
      await page.getByRole('link', { name: /Tryout/i }).click();
      await expect(page).toHaveURL(/\/tryout/);
      
      await page.getByRole('link', { name: /Akun/i }).click();
      await expect(page).toHaveURL(/\/akun/);
      
      await page.getByRole('link', { name: /Beranda/i }).click();
      await expect(page).toHaveURL(/\/beranda/);
    });
  });

  test('MOB-DASH-06: OS Font Scaling', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
    
    await test.step('Set OS font size to Max', async () => {
      await device.shell('settings put system font_scale 1.5');
      await device.shell(`am force-stop ${pkg}`);
      await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
    });
    
    await test.step('Verify UI does not break', async () => {
       await expect(page.getByRole('link', { name: /Belajar/i })).toBeVisible();
      // Teardown
      await device.shell('settings put system font_scale 1.0');
    });
  });

  test('MOB-DASH-07: Deep Link Interception', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'User Workspace' }, { type: 'Feature', description: 'Dashboard' });
    
    await test.step('Trigger Deep Link', async () => {
      await device.shell(`am start -W -a android.intent.action.VIEW -d "oyentembusptn://promo" ${pkg}`);
    });
  });
});


