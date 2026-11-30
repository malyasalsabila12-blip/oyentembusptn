const { _android: android } = require('playwright');

(async () => {
  const [device] = await android.devices();
  const packages = await device.shell('pm list packages');
  const packageStr = packages.toString();
  console.log('Packages:');
  const myApps = packageStr.split('\n').filter(p => !p.includes('com.android.') && !p.includes('com.google.'));
  console.log(myApps.join('\n'));
  await device.close();
})();
