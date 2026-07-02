const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('senalandia', {
  platform: process.platform,
  isElectron: true
});
