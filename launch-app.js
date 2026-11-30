const { _android: android } = require('playwright');
const fs = require('fs');

(async () => {
  const [device] = await android.devices();
  console.log('Launching app...');
  await device.shell('monkey -p ai.oyentembusptn.app -c android.intent.category.LAUNCHER 1');
  
  // Wait for the app to start
  await new Promise(r => setTimeout(r, 5000));
  
  // Dump UI
  const result = await device.shell('uiautomator dump /sdcard/window_dump.xml');
  const xml = await device.shell('cat /sdcard/window_dump.xml');
  fs.writeFileSync('app_dump_1.xml', xml.toString());
  console.log('Dumped UI to app_dump_1.xml');
  
  await device.screenshot({ path: 'app_screen_1.png' });
  console.log('Screenshot saved to app_screen_1.png');
  
  await device.close();
})();
