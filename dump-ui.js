const { _android: android } = require('playwright');

(async () => {
  const [device] = await android.devices();
  
  // Dump the UI tree
  const tree = await device.info({ selector: '*' });
  
  const fs = require('fs');
  fs.writeFileSync('ui-tree.json', JSON.stringify(tree, null, 2));
  
  console.log('UI tree saved to ui-tree.json');
  
  await device.close();
})();
