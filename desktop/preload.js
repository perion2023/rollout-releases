// Tells the game which build it is, so it can offer newer ones.
const { contextBridge } = require('electron');
const arg = process.argv.find(a => a.startsWith('--rollout-build='));
contextBridge.exposeInMainWorld('ROLLOUT_DESKTOP', { build: arg ? parseInt(arg.split('=')[1], 10) || 0 : 0 });
