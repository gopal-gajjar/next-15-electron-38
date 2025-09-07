import { app, BrowserWindow } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
import serve from 'electron-serve';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let mainWindow;
const isDev = !app.isPackaged;
console.log("App.isPackaged:", app.isPackaged);

const loadProdURL = serve({ directory: path.join(__dirname, '../out') });

async function bootstrap() {
  await app.whenReady();

  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:3000');
  } else {
    loadProdURL(mainWindow);
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });
}

bootstrap();

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
