const { app, BrowserWindow, protocol, net, Menu, ipcMain } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

// Eigenes Schema statt file://, damit Musik per fetch und Spielstände zuverlässig funktionieren
protocol.registerSchemesAsPrivileged([{ scheme: 'skyduel', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

const base = path.join(__dirname, 'app');
let win;

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    protocol.handle('skyduel', req => {
      const file = path.normalize(path.join(base, decodeURIComponent(new URL(req.url).pathname)));
      if (!file.startsWith(base + path.sep)) return new Response('', { status: 403 });
      return net.fetch(pathToFileURL(file).toString());
    });
    Menu.setApplicationMenu(null);
    win = new BrowserWindow({
      width: 1280, height: 720, fullscreen: !process.argv.includes('--fenster'),
      backgroundColor: '#07101d', title: 'Sky Duel', autoHideMenuBar: true,
      webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false, preload: path.join(__dirname, 'preload.js') },
    });
    win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    win.webContents.on('will-navigate', e => e.preventDefault());
    win.webContents.on('before-input-event', (e, i) => {
      if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    });
    ipcMain.on('vollbild', () => win.setFullScreen(!win.isFullScreen()));
    ipcMain.on('beenden', () => app.quit());
    win.loadURL('skyduel://spiel/index.html');
  });
  app.on('window-all-closed', () => app.quit());
}
