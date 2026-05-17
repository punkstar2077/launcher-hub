const { app } = require("electron");
const path = require("path");
const log = require("electron-log");
const analytics = require("../analytics");
const SimpleAPI = require('../simpleAPI');

// Importar servicios
const WindowService = require('./services/WindowService');
const AuthService = require('./services/AuthService');
const SystemService = require('./services/SystemService');
const GameService = require('./services/GameService');
const FileService = require('./services/FileService');
const UpdateService = require('./services/UpdateService');
const IpcHandlers = require('./handlers/IpcHandlers');

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
  return;
}

if (gotLock) {
  app.on('second-instance', () => {
    if (windowService) {
      const win = windowService.getWindow();
      if (win) {
        if (win.isMinimized()) win.restore();
        win.focus();
      }
    }
  });
}

// Inicializar log
log.info("App starting...");

// Instancias de servicios
let windowService = null;
let authService = null;
let systemService = null;
let gameService = null;
let fileService = null;
let updateService = null;
let ipcHandlers = null;
let apiServer = null;

/**
 * Inicializa todos los servicios de la aplicación
 */
async function initializeServices() {
  // Crear servicios en orden de dependencia
  windowService = new WindowService();

  systemService = new SystemService(windowService, null);
  await systemService.initialize();
  
  authService = new AuthService(windowService, systemService);
  systemService.setAuthService(authService);
  
  fileService = new FileService(windowService);
  gameService = new GameService(windowService, systemService, authService);
  updateService = new UpdateService(windowService);
  
  // Inicializar servicios
  fileService.initialize();
  gameService.initialize();
  
  // Configurar manejadores IPC
  ipcHandlers = new IpcHandlers(windowService, authService, gameService, fileService);
  
  // Inicializar API
  initializeAPI();
}

/**
 * Inicializa el servidor API
 */
async function initializeAPI() {
  try {
    apiServer = new SimpleAPI(23000, authService.getLoginToken());
    await apiServer.start();
    authService.setApiServer(apiServer);
    console.log('[API] Servidor API iniciado correctamente');
  } catch (error) {
    console.error('[API] Error al iniciar la API:', error);
    app.quit();
  }
}

// Cuando la aplicación está lista
app.whenReady().then(async () => {
  // Registrar evento de inicio en analytics
  analytics.trackEvent("launcher_start");
  
  // Inicializar servicios
  await initializeServices();
  
  // Crear ventana principal
  windowService.createWindow();
  
  // Verificar actualizaciones
  updateService.checkForUpdates();
  
  // Configurar protocolo personalizado para autenticación
  authService.setProtocol();
  
  // Detectar idioma del sistema
  let lang = app.getLocale();
  let _run = "VM.checkLang('"+lang+"')";
  windowService.runInBrowser(_run);

  // Obtener notificacioness
  systemService.getNotifications();
});

// Cerrar la aplicación cuando todas las ventanas se cierren (excepto en macOS)
app.on("window-all-closed", function () {
  if (process.platform !== "darwin") app.quit();
});

// Limpiar recursos antes de cerrar la aplicación
app.on('before-quit', async () => {
  if (apiServer) {
    await apiServer.stop();
  }
});

// Exportar el módulo para uso en otros archivos
module.exports = {
  windowService,
  authService,
  systemService,
  gameService,
  fileService,
  updateService
};
