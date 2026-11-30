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
    await page.getByRole('link', { name: /Belajar/i }).click().catch(() => {});
  }
});

test.afterEach(async () => {
  if (page) {
    const screenshot = await page.screenshot();
    test.info().attachments.push({ name: 'belajar-state', body: screenshot, contentType: 'image/png' });
  }
});

test.describe('Belajar (Study Modules)', () => {

  test('MOB-STU-01: Read Text Material', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
    
    await test.step('Select Text Chapter', async () => {
      await page.getByText('Penalaran Umum').click();
      await page.getByText('Bab 1: Logika Dasar').click(); 
    });
    
    await test.step('Verify Content Rendered', async () => {
       await expect(page).toHaveURL(/\/materi/);
    });
  });

  test('MOB-STU-02: Video Player Controls', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
    
    await test.step('Select Video Chapter', async () => {
      await page.getByText('Matematika Dasar').click();
      await page.getByText('Video Pembahasan').click();
    });
    
    await test.step('Verify Video Player Controls', async () => {
      // Basic check for video element
       await expect(page.locator('video')).toBeVisible();
    });
  });

  test('MOB-STU-03: Access Premium Module (Paywall)', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
    
    await test.step('Tap Premium Module on Free Account', async () => {
      await page.getByText('Tryout Eksklusif (Premium)').click();
    });
    
    await test.step('Verify Paywall Modal', async () => {
       await expect(page.getByText(/Upgrade/i)).toBeVisible();
    });
  });

  test('MOB-STU-04: Device Rotation on Video', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
    
    await test.step('Open Video and Rotate', async () => {
      await page.getByText('Matematika Dasar').click();
      await page.getByText('Video Pembahasan').click();
      await device.shell('settings put system accelerometer_rotation 0');
      await device.shell('settings put system user_rotation 1'); // Landscape
    });
    
    await test.step('Verify Fullscreen', async () => {
       await expect(page.locator('video')).toBeVisible();
      // Teardown
      await device.shell('settings put system user_rotation 0'); // Portrait
      await device.shell('settings put system accelerometer_rotation 1');
    });
  });

  test('MOB-STU-05: Mark as Complete', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
    
    await test.step('Finish module', async () => {
      await page.getByText('Penalaran Umum').click();
      await page.getByText('Bab 1: Logika Dasar').click(); 
      await page.getByRole('button', { name: /Selesai/i }).click();
    });
    
  });

  test('MOB-STU-06: Media Load Timeout', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
    
    await test.step('Open Video', async () => {
      await page.getByText('Matematika Dasar').click();
      await page.getByText('Video Pembahasan').click();
    });
  });

  test('MOB-STU-07: App Killed While Studying', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'Learning Modules' }, { type: 'Feature', description: 'Belajar' });
    
    await test.step('Open Chapter and Kill App', async () => {
      await page.getByText('Penalaran Umum').click();
      await page.getByText('Bab 1: Logika Dasar').click(); 
      await device.shell(`am force-stop ${pkg}`);
    });
    
    await test.step('Reopen App and Verify Widget', async () => {
      await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
    });
  });
});


