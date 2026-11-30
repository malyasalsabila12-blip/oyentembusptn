const { _android: android } = require('playwright');
const fs = require('fs');

(async () => {
  const [device] = await android.devices();
  console.log('Connecting to device...');
  
  // Launch the app
  await device.shell('am start -n ai.oyentembusptn.app/.MainActivity');
  await new Promise(r => setTimeout(r, 5000));
  
  const webViews = await device.webViews();
  console.log(`Found ${webViews.length} WebViews`);
  for (const wv of webViews) {
    console.log(`WebView PID: ${wv.pid()}, pkg: ${wv.pkg()}`);
  }
  
  await device.close();
})();
