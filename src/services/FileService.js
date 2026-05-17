const fs = require("fs");
const path = require("path");
const winreg = require('winreg');
const { app } = require('electron');

/**
* Service to manage file and registry operations
*/
class FileService {
  constructor(windowService) {
    this.windowService = windowService;
    this.ragempPath = "C:/GTAHub/RAGEMP";
    this.documentsPath = app.getPath('documents');
    this.pathUser = this.documentsPath.replace('\\Documents', '');
  }

  /**
   * Initializes the service
   */
  initialize() {
    // Copy required files on startup
    setTimeout(() => {
      this.copyRageToRageFolder();
    }, 10);
  }

  /**
   * Copies RAGEMP files to the destination folder
   */
  copyRageToRageFolder() {
    // first make sure rage directory exists
    if (!fs.existsSync(this.ragempPath)) {
      fs.mkdirSync(this.ragempPath, { recursive: true });
    }
    // now copy to rage directory updater.exe if it does not exist.
    try {
      if (fs.existsSync(path.join(this.ragempPath, "updater.exe"))) return;

      const srcUpdater = path.join(__dirname, "../../RAGEMP", "updater.exe");
      const dstUpdater = path.join(this.ragempPath, "updater.exe");
      if (fs.existsSync(srcUpdater)) {
        fs.copyFileSync(srcUpdater, dstUpdater);
      } else {
        console.warn("Source updater.exe not found: " + srcUpdater);
      }
    } catch (e) {
      console.error("Failed to copy updater.exe", e);
    }
  }

  /**
   * Removes a RAGE-MP registry key
   * @returns {Promise<boolean>} - True if removed successfully
   */
  removeRegRage() {
    return new Promise((resolve, reject) => {
      const regKey = new winreg({
        hive: winreg.HKCU,
        key: '\\SOFTWARE\\RAGE-MP'
      });
      
      regKey.remove('launch.cefPort', (err) => {
        if (err) {
          reject(err);
        } else {
          resolve(true);
          console.log('Valor eliminado con éxito');
        }
      });
    });
  }

  /**
   * Checks the game installation
   */
  async checkGame() {
    // Remove development registry key
    try {
      await this.removeRegRage();
      console.log("Clave de registro eliminada");
    }
    catch(err) {
      console.log("Error deleting key, it may not exist");
    }

    const gtaVInstallation = await this.findGtaVInstallation();
    if (gtaVInstallation) {
      this.checkGameSendInfo(false);
    } else {
      this.checkRegisterGame(); 
    }
  }

  /**
   * Notifies the frontend about the game state
   * @param {boolean} status - True if the game was not found
   */
  checkGameSendInfo(status) {
    let _run = "VM.checkNoGame(" + status + ")";
    this.windowService.runInBrowser(_run);
  }

  /**
   * Checks the game installation in the registry
   */
  async checkRegisterGame() {
    const gtaVKeys = [
      new winreg({
        hive: winreg.HKLM,
        key: '\\SOFTWARE\\Rockstar Games\\Grand Theft Auto V'
      }),
      new winreg({
        hive: winreg.HKLM,
        key: '\\SOFTWARE\\Wow6432Node\\Rockstar Games\\Grand Theft Auto V'
      }),
      new winreg({
        hive: winreg.HKCU,
        key: '\\Software\\Rockstar Games\\Grand Theft Auto V'
      }),
      new winreg({
        hive: winreg.HKLM,
        key: '\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\App Paths\\GTAV.exe'
      }),
      new winreg({
        hive: winreg.HKCU,
        key: '\\Software\\Rockstar Games\\Grand Theft Auto V'
      }),
      new winreg({
        hive: winreg.HKCU,
        key: '\\Software\\Microsoft\\Windows\\CurrentVersion\\AppData\\Local\\Rockstar Games\\Grand Theft Auto V'
      }),
      new winreg({
        hive: winreg.HKLM,
        key: '\\SOFTWARE\\Classes\\GTAV.exe'
      }),
      new winreg({
        hive: winreg.HKLM,
        key: '\\SOFTWARE\\Classes\\Grand Theft Auto V'
      }),
    ];

    const checkRegistryKey = (key) => new Promise((resolve) => {
      key.values((err, items) => {
        resolve(!err && items.some(item => item.name === 'InstallPath'));
      });
    });

    const results = await Promise.all(gtaVKeys.map(checkRegistryKey));
    const gameInstalled = results.some(result => result);
    
    this.checkGameSendInfo(!gameInstalled);
  }

  /**
   * Searches for GTA V installation in known paths
   * @returns {Promise<string|null>} - Installation path or null if not found
   */
  async findGtaVInstallation() {
    const gtaVRoutes = this.getGtaVRoutes();
    
    for (const route of gtaVRoutes) {
      const installationRoute = await this.findExeInstallation(route);
      if (installationRoute) {
        return installationRoute;
      }
    }
    return null;
  }

  /**
   * Checks if a path contains .exe files
   * @param {string} route - Path to check
   * @returns {Promise<string|null>} - Path if it contains .exe, null otherwise
   */
  findExeInstallation(route) {
    return new Promise((resolve) => {
      fs.readdir(route, (err, files) => {
        if (err) {
          resolve(null);
        } else {
          const exeFiles = files.filter(file => /\.exe$/i.test(file));
          if (exeFiles.length > 0) {
            resolve(route);
          } else {
            resolve(null);
          }
        }
      });
    });
  }

  /**
   * Gets possible GTA V installation paths
   * @returns {string[]} - Array of possible paths
   */
  getGtaVRoutes() {
    return [
      'C:\\Program Files\\Rockstar Games\\Grand Theft Auto V',
      'C:\\Program Files (x86)\\Rockstar Games\\Grand Theft Auto V',
      'C:\\Games\\Rockstar Games\\Grand Theft Auto V',
      'D:\\Games\\Rockstar Games\\Grand Theft Auto V',
      this.pathUser + '\\Documents\\Rockstar Games\\Grand Theft Auto V',
      'C:\\Program Files\\Steam\\steamapps\\common\\Grand Theft Auto V',
      'C:\\Program Files (x86)\\Steam\\steamapps\\common\\Grand Theft Auto V',
      'D:\\Steam\\steamapps\\common\\Grand Theft Auto V',
      'C:\\Program Files\\Epic Games\\GTAV',
      'C:\\Program Files\\Epic Games\\Grand Theft Auto V',
      'C:\\Program Files (x86)\\Epic Games\\Grand Theft Auto V',
      'D:\\Epic Games\\Grand Theft Auto V',
      'C:\\Program Files\\Rockstar Games\\Launcher\\Grand Theft Auto V',
      'C:\\Program Files (x86)\\Rockstar Games\\Launcher\\Grand Theft Auto V',
      'D:\\Rockstar Games\\Launcher\\Grand Theft Auto V',
      'C:\\Program Files\\GOG Galaxy\\Games\\Grand Theft Auto V',
      'C:\\Program Files (x86)\\GOG Galaxy\\Games\\Grand Theft Auto V',
      'D:\\GOG Galaxy\\Games\\Grand Theft Auto V',
      'C:\\Program Files\\Origin Games\\Grand Theft Auto V',
      'C:\\Program Files (x86)\\Origin Games\\Grand Theft Auto V',
      'D:\\Origin Games\\Grand Theft Auto V',
      'C:\\Program Files\\Ubisoft\\Grand Theft Auto V',
      'C:\\Program Files (x86)\\Ubisoft\\Grand Theft Auto V',
      'D:\\Ubisoft\\Grand Theft Auto V',
      'C:\\Program Files\\Battle.net\\Grand Theft Auto V',
      'C:\\Program Files (x86)\\Battle.net\\Grand Theft Auto V',
      'D:\\Battle.net\\Grand Theft Auto V',
      'C:\\Program Files\\WindowsApps\\RockstarGames.GrandTheftAutoV_1.0.0.0_x64__8wekyb3d8bbwe',
      'C:\\Program Files\\WindowsApps\\RockstarGames.GrandTheftAutoV_1.0.0.0_x86__8wekyb3d8bbwe',
      'D:\\WindowsApps\\RockstarGames.GrandTheftAutoV_1.0.0.0_x64__8wekyb3d8bbwe',
      'C:\\Program Files\\Green Man Gaming\\Grand Theft Auto V',
      'C:\\Program Files (x86)\\Green Man Gaming\\Grand Theft Auto V',
      'D:\\Green Man Gaming\\Grand Theft Auto V',
      'C:\\Program Files\\Humble Bundle\\Grand Theft Auto V',
      'C:\\Program Files (x86)\\Humble Bundle\\Grand Theft Auto V',
      'D:\\Humble Bundle\\Grand Theft Auto V'
    ];
  }

  /**
   * Sets the RAGEMP path
   * @param {string} path - Path to RAGEMP
   */
  setRagempPath(path) {
    this.ragempPath = path;
  }

  /**
   * Gets the RAGEMP path
   * @returns {string} - RAGEMP path
   */
  getRagempPath() {
    return this.ragempPath;
  }
}

module.exports = FileService;
