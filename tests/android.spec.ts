import { test, expect, _android as android } from '@playwright/test';

test('Android automation test', async () => {
  // Connect to the device
  const [device] = await android.devices();
  console.log('Connected to model:', device.model());

  // Take a screenshot of the home screen
  await device.screenshot({ path: 'test-results/home_screen.png' });

  // Example: Launch Chrome browser (replace with your app package name)
  await device.shell('am force-stop com.android.chrome');
  const context = await device.launchBrowser();
  const page = await context.newPage();
  
  await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/);
  
  await context.close();
  await device.close();
});
