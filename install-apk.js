const { _android: android } = require('playwright');
const fs = require('fs');

(async () => {
  const [device] = await android.devices();
  const apkPath = 'C:\\Users\\Advan\\Downloads\\app-release.apk';
  
  if (!fs.existsSync(apkPath)) {
    console.error('APK not found!');
    process.exit(1);
  }
  
  console.log('Installing APK...');
  // Playwright device API might have installApk
  if (device.installApk) {
    await device.installApk(fs.readFileSync(apkPath));
    console.log('Installed successfully!');
  } else {
    console.log('device.installApk is not available. Let\'s check prototype:', Object.keys(Object.getPrototypeOf(device)));
  }
  
  await device.close();
})();
