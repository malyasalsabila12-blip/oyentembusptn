const { _android: android } = require('playwright');
const fs = require('fs');

(async () => {
  const [device] = await android.devices();
  console.log('Clearing logs...');
  await device.shell('logcat -c');

  console.log('Force stopping and launching app...');
  await device.shell('am force-stop ai.oyentembusptn.app');
  await device.shell('monkey -p ai.oyentembusptn.app -c android.intent.category.LAUNCHER 1');
  
  // Wait longer to ensure it loads
  console.log('Waiting 10 seconds...');
  await new Promise(r => setTimeout(r, 10000));
  
  const xmlOutput = await device.shell('uiautomator dump /sdcard/window_dump2.xml && cat /sdcard/window_dump2.xml');
  fs.writeFileSync('app_dump_2.xml', xmlOutput.toString());
  
  await device.screenshot({ path: 'app_screen_2.png' });
  
  const logs = await device.shell('logcat -d -v time -s AndroidRuntime:* *:E');
  fs.writeFileSync('app_crash_logs.txt', logs.toString());
  
  console.log('Done! Dump saved to app_dump_2.xml, logs to app_crash_logs.txt');
  await device.close();
})();
