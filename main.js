const {app, BrowserWindow, Menu} = require('electron');
const path = require('path');
function createWindow(){
  const win = new BrowserWindow({
    width: 1280, height: 900, minWidth: 900, minHeight: 650,
    title: 'Daily Routine — Become Unrecognizable',
    icon: path.join(__dirname, 'icon.ico'),
    backgroundColor: '#0b0820',
    autoHideMenuBar: true,
    webPreferences: { nodeIntegration: false, contextIsolation: true }
  });
  Menu.setApplicationMenu(null);
  win.loadFile('index.html');
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
