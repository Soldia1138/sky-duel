const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desktop', {
  vollbild: () => ipcRenderer.send('vollbild'),
  beenden: () => ipcRenderer.send('beenden'),
});
