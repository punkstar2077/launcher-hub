const { autoUpdater } = require("electron-updater");
const log = require("electron-log");

/**
* Service to manage automatic updates
*/
class UpdateService {
  constructor(windowService) {
    this.windowService = windowService;
    
    // Configure logger
    autoUpdater.logger = log;
    autoUpdater.logger.transports.file.level = "info";
    
    // Configure update events
    this.setupUpdateEvents();
  }

  /**
   * Sets up update events
   */
  setupUpdateEvents() {
    autoUpdater.on("checking-for-update", () => {
      log.info("check for updates...");
    });
    
    autoUpdater.on("update-available", (info) => {
      this.windowService.runInBrowser("VM.updating = true");
    });
    
    autoUpdater.on("update-not-available", (info) => {
      log.info("Update not available.");
      this.windowService.runInBrowser("VM.updating = false");
    });
    
    autoUpdater.on("error", (err) => {
      log.info("Error: " + err);
      this.windowService.runInBrowser("VM.updating = false");
      this.windowService.runInBrowser("VM.errorUpdate()");
    });
    
    autoUpdater.on("download-progress", (progressObj) => {
      let progress = Math.round(progressObj.percent);
      this.windowService.runInBrowser("VM.updatingProgress=" + progress);
      log.info("progress");
    });
    
    autoUpdater.on("update-downloaded", (info) => {
      log.info("Downloaded!");
      autoUpdater.quitAndInstall();
    });
  }

  /**
   * Checks for available updates
   */
  checkForUpdates() {
    autoUpdater.checkForUpdates();
  }
}

module.exports = UpdateService;
