const { _android: android } = require('playwright');

(async () => {
  const devices = await android.devices();
  console.log(`Found ${devices.length} devices.`);
  for (const device of devices) {
    console.log(`Model: ${device.model()}, Serial: ${device.serial()}`);
  }
  process.exit(0);
})();
