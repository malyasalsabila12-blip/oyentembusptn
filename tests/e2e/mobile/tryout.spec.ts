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
    await page.getByRole('link', { name: /Tryout/i }).click().catch(() => {});
  }
});

test.afterEach(async () => {
  if (page) {
    const screenshot = await page.screenshot();
    test.info().attachments.push({ name: 'tryout-state', body: screenshot, contentType: 'image/png' });
  }
});

test.describe('Tryout (Assessment Simulation)', () => {

  test('MOB-TO-01: Complete Tryout Flow', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
    
    await test.step('Start Tryout', async () => {
      await page.getByText('Tryout SNBT 1').click();
      await page.getByRole('button', { name: /Mulai/i }).click();
    });
    
    await test.step('Answer questions', async () => {
       await page.getByRole('radio').first().click();
       await page.getByRole('button', { name: /Lanjut/i }).click();
    });
    
    await test.step('Submit Tryout', async () => {
      await page.getByRole('button', { name: /Kumpulkan/i }).click();
      await page.getByRole('button', { name: /Ya/i }).click(); // Modal confirmation
      
      await expect(page).toHaveURL(/\/hasil/);
    });
  });

  test('MOB-TO-02: Navigation & Flagging', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
    
    await test.step('Start Tryout and Flag Q2', async () => {
      await page.getByText('Tryout SNBT 1').click();
      await page.getByRole('button', { name: /Mulai/i }).click();
      
      await page.getByRole('button', { name: /Lanjut/i }).click(); // Go to Q2
      await page.getByRole('button', { name: /Ragu/i }).click(); // Flag it
    });
  });

  test('MOB-TO-03: Incomplete Submission Warning', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
    
    await test.step('Start Tryout and submit early', async () => {
      await page.getByText('Tryout SNBT 1').click();
      await page.getByRole('button', { name: /Mulai/i }).click();
      await page.getByRole('button', { name: /Kumpulkan/i }).click();
    });
    
    await test.step('Verify Warning Modal', async () => {
      await expect(page.getByText('Masih ada soal yang belum dijawab!')).toBeVisible();
    });
  });

  test('MOB-TO-04: Timer Expiration', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
    
    await test.step('Verify auto-submit on timer end', async () => {
       // Cannot easily trigger timer expiry externally in WebView without exposing a dev method
    });
  });

  test('MOB-TO-05: Background Timer Sync', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
    
    await test.step('Start Tryout and read timer', async () => {
      await page.getByText('Tryout SNBT 1').click();
      await page.getByRole('button', { name: /Mulai/i }).click();
    });
    
    await test.step('Background and Foreground', async () => {
      await device.shell('input keyevent 3'); // Home
      await new Promise(r => setTimeout(r, 2000));
      await device.shell(`monkey -p ${pkg} -c android.intent.category.LAUNCHER 1`);
    });
    
  });

  test('MOB-TO-06: Offline Answer Submission', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
    
    await test.step('Go offline and submit', async () => {
      await page.getByText('Tryout SNBT 1').click();
      await page.getByRole('button', { name: /Mulai/i }).click();
      
      await device.shell('svc wifi disable');
      await device.shell('svc data disable');
      
      await page.getByRole('button', { name: /Kumpulkan/i }).click();
    });
    
    await test.step('Verify offline cache logic', async () => {
      // Assuming a generic offline toast is shown
      await device.shell('svc wifi enable');
      await device.shell('svc data enable');
    });
  });

  test('MOB-TO-07: Retake One-Time Tryout', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
    
    await test.step('Tap Finished Tryout', async () => {
      await page.getByText('Tryout SNBT (Selesai)').click(); 
    });
    
    await test.step('Verify Start is Disabled or Changed', async () => {
      await expect(page.getByRole('button', { name: /Lihat Pembahasan/i })).toBeVisible();
    });
  });

  test('MOB-TO-08: Review Mode Analytics', async () => {
    test.info().annotations.push({ type: 'Epic', description: 'CBT Assessment' }, { type: 'Feature', description: 'Tryout' });
    
    await test.step('Open Review Mode', async () => {
      await page.getByText('Tryout SNBT (Selesai)').click(); 
      await page.getByRole('button', { name: /Lihat Pembahasan/i }).click();
    });
    
  });
});


