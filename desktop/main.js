// Rollout for Windows: one window, the game, nothing else.
const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

function create() {
  const win = new BrowserWindow({
    width: 1280, height: 760, minWidth: 640, minHeight: 400,
    backgroundColor: '#000000', title: 'Rollout', autoHideMenuBar: true, show: false,
    icon: path.join(__dirname, 'app', 'icons', 'icon-512.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      additionalArguments: ['--rollout-build=' + app.getVersion().split('.').pop()],
      contextIsolation: true, sandbox: false, backgroundThrottling: false
    }
  });
  win.removeMenu();
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  // links (like the update download) open in the normal browser
  const ext = url => { if (!url.startsWith('file:')) { shell.openExternal(url); return true; } return false; };
  win.webContents.setWindowOpenHandler(({ url }) => { ext(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (ext(url)) e.preventDefault(); });
  // F11 toggles full screen
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}

app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
