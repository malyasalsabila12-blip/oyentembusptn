const { _android: android } = require('playwright');

(async () => {
  console.log('Connecting to device...');
  const [device] = await android.devices();
  console.log('Model:', device.model());
  console.log('Serial:', device.serial());
  
  await device.screenshot({ path: 'device_screen.png' });
  console.log('Screenshot saved to device_screen.png');
  
  await device.close();
})();
