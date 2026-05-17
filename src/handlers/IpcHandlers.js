const { ipcMain, shell, dialog } = require("electron");
const ValidationUtils = require('../utils/ValidationUtils');

/**
* Class to handle IPC events between the main process and the renderer
*/
class IpcHandlers {
  constructor(windowService, authService, gameService, fileService) {
    this.windowService = windowService;
    this.authService = authService;
    this.gameService = gameService;
    this.fileService = fileService;
    
    // Initialize handlers
    this.setupHandlers();
  }

  /**
   * Sets up all IPC event handlers
   */
  setupHandlers() {
    this.setupWindowHandlers();
    this.setupGameHandlers();
    this.setupAuthHandlers();
    this.setupUtilHandlers();
  }

  /**
   * Sets up window-related handlers
   */
  setupWindowHandlers() {
    ipcMain.handle("minimize", (event, args) => {
      this.windowService.minimize();
    });

    ipcMain.handle("close", (event, args) => {
      this.windowService.close();
    });
  }

  /**
   * Sets up game-related handlers
   */
  setupGameHandlers() {
    ipcMain.handle("initCheckGame", (event, args) => {
      this.fileService.checkGame();
    });

    ipcMain.handle("play", (event, serverID) => {
      this.gameService.playGame(serverID);
    });

    ipcMain.handle('open-directory-dialog', async () => {
      const result = await dialog.showOpenDialog(this.windowService.win, {
        properties: ['openDirectory']
      });
      
      if (!result.canceled && result.filePaths.length > 0) {
        console.log(result.filePaths[0]);
        return result.filePaths[0];
      }
      return null;
    });

    ipcMain.handle("update-reg-key-version", (event, path) => {
      this.gameService.updateRegKeyVersion(path);
    });

    ipcMain.handle("get-version-path", () => {
      this.gameService.getRegKeyVersion();
    });
  }

  /**
   * Sets up authentication-related handlers
   */
  setupAuthHandlers() {
    ipcMain.handle("loginScreen", (event) => {
      this.authService.showLoginScreen();
    });

    ipcMain.handle("supportScreen", (event, url) => {
      this.authService.showSupportScreen(url);
    });

    ipcMain.handle("loadPerfil", (event, name, type, serverID) => {
      if (!type || !name) {
        return;
      }
      this.authService.loadPerfil(name, type, serverID);
    });

    ipcMain.handle('screenResize', (event, max) => {
      this.windowService.resizeWindow(max);
    });

    ipcMain.handle("onClickLogout", (event) => {
      this.authService.logout();
    });
  }

  /**
   * Sets up utility handlers
   */
  setupUtilHandlers() {
    ipcMain.handle("open-link", (event, url) => {
      shell.openExternal(url);
    });

    ipcMain.handle("openSupport", (event, url) => {
      const loginToken = this.authService.getLoginToken();
      if (loginToken && ValidationUtils.isValidJWT(loginToken)) {
        this.windowService.runInBrowser("VM.openSupportView('" + loginToken + "')");
      } else {
        shell.openExternal(url);
      }
    });
  }
}

module.exports = IpcHandlers;
