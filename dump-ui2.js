const { _android: android } = require('playwright');
const fs = require('fs');

(async () => {
  const [device] = await android.devices();
  
  // Dump UI
  const result = await device.shell('uiautomator dump /sdcard/window_dump.xml');
  console.log(result.toString());
  
  const xml = await device.shell('cat /sdcard/window_dump.xml');
  fs.writeFileSync('window_dump.xml', xml.toString());
  
  console.log('UI dumped to window_dump.xml');
  await device.close();
})();
