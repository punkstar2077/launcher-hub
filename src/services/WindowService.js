const { BrowserWindow, nativeImage, shell, screen } = require("electron");
const path = require("path");

/**
* Service to manage the application's main window
*/
class WindowService {
  constructor() {
    this.win = null;
  }

  /**
   * Creates and configures the main window
   */
  createWindow() {
    this.win = new BrowserWindow({
      width: 1024,
      height: 650,
      icon: path.join(__dirname, "../../img/iconbig.ico"),
      frame: false,
      webPreferences: {
        webSecurity: false,
        preload: path.join(__dirname, "../../preload.js"),
        nodeIntegration: false,
        contextIsolation: true,
      },
      resizable: false,
      show: false,
    });

    this.win.loadFile("index.html");
    setTimeout(() => this.win.show(), 500);
    // this.win.webContents.openDevTools()

    if (process.platform === 'win32') {
      require('electron').app.setUserTasks([
        {
          program: process.execPath,
          arguments: '',
          iconPath: process.execPath,
          iconIndex: 0,
          title: 'Nueva tarea',
          description: 'Descripción de la tarea'
        }
      ]);
    }

    this.win.webContents.setWindowOpenHandler((details) => {
      if (details.url != '') {
        shell.openExternal(details.url);
        return { action: 'deny' };
      }
      return { action: 'allow' };
    });

    this.win.once('show', () => {
      this.setOfflineOverlayIcon();
    });

    return this.win;
  }

  /**
   * Executes JavaScript code in the browser
   * @param {string} code - Code to execute
   */
  runInBrowser(code) {
    if (this.win && this.win.webContents) {
      this.win.webContents.executeJavaScript(code);
    }
  }

  /**
   * Minimizes the window
   */
  minimize() {
    if (this.win) {
      this.win.minimize();
    }
  }

  /**
   * Closes the window
   */
  close() {
    if (this.win) {
      this.win.close();
    }
  }

  /**
   * Sets the overlay icon as offline
   */
  setOfflineOverlayIcon() {
    const imgPath = path.join(__dirname, '../../img', 'icon-offline.png');
    let overlayIcon = nativeImage.createFromPath(imgPath);
    if (overlayIcon.isEmpty()) {
      console.warn('[Overlay] Could not load icon from path: ', imgPath);
      return;
    }

    const sizedIcon = overlayIcon.resize({ width: 16, height: 16, quality: 'best' });
    this.win.setOverlayIcon(sizedIcon, 'Offline');
  }

  /**
   * Sets the overlay icon as online
   */
  setOnlineOverlayIcon() {
    const imgPath = path.join(__dirname, '../../img', 'icon-online.png');
    let overlayIcon = nativeImage.createFromPath(imgPath);
    if (overlayIcon.isEmpty()) {
      console.warn('[Overlay] Could not load icon from path: ', imgPath);
      return;
    }

    const sizedIcon = overlayIcon.resize({ width: 16, height: 16, quality: 'best' });
    this.win.setOverlayIcon(sizedIcon, 'Online');
  }

  /**
   * Updates the taskbar badge
   * @param {number} count - Number to display on the badge
   */
  updateBadge(count) {
    if (process.platform === 'win32') {
      const app = require('electron').app;
      if (count > 0) {
        app.setBadgeCount(count);
      } else {
        app.setBadgeCount(0);
      }
    }
  }

  /**
   * Gets the main window
   * @returns {BrowserWindow} - Main window instance
   */
  getWindow() {
    return this.win;
  }

  /**
   * Resize the window
   * @param {boolean} max - If true, resize the window to the maximum size
   */
  resizeWindow(max) {
    if (this.win) {
      const { width, height } = this.getOptimalWindowSize(max);
      const targetWidth = width;
      const targetHeight = height;

      this.win.setResizable(true);
      this.win.setSize(targetWidth, targetHeight);
      this.win.center();
      setTimeout(() => {
        this.win.setResizable(false);
      }, 100);
    }
  }

  getOptimalWindowSize(max) {
    const targetWidth = 1024;
    const targetHeight = 650;
    if (!max) {
      return { width: targetWidth, height: targetHeight };
    }

    const currentDisplay = screen.getDisplayNearestPoint(screen.getCursorScreenPoint());
    const screenWidth = currentDisplay.workAreaSize.width;
    const screenHeight = currentDisplay.workAreaSize.height;
    
    if (screenWidth <= targetWidth || screenHeight <= targetHeight) {
      return { width: targetWidth, height: targetHeight };
    }
    
    const maxWidth = screenWidth * 0.8;
    const maxHeight = screenHeight * 0.8;
    
    const scale = Math.min(maxWidth / targetWidth, maxHeight / targetHeight);
    
    return {
      width: Math.floor(targetWidth * scale),
      height: Math.floor(targetHeight * scale)
    };
  }
}

module.exports = WindowService;
