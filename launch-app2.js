const { _android: android } = require('playwright');
const fs = require('fs');

(async () => {
  const [device] = await android.devices();
  console.log('Launching app again...');
  await device.shell('monkey -p ai.oyentembusptn.app -c android.intent.category.LAUNCHER 1');
  
  // Wait 10 seconds
  await new Promise(r => setTimeout(r, 10000));
  
  // Dump UI
  const result = await device.shell('uiautomator dump /sdcard/window_dump2.xml');
  const xml = await device.shell('cat /sdcard/window_dump2.xml');
  fs.writeFileSync('app_dump_2.xml', xml.toString());
  console.log('Dumped UI to app_dump_2.xml');
  
  await device.screenshot({ path: 'app_screen_2.png' });
  
  await device.close();
})();
