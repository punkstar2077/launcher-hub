const { protocol } = require("electron");
const axios = require('axios');
const { jwtDecode } = require('jwt-decode');
const ValidationUtils = require('../utils/ValidationUtils');

/**
* Service to manage authentication and user profiles
*/
class AuthService {
  constructor(windowService, systemService) {
    this.systemService = systemService;
    this.APP_ENDPOINTS = this.systemService.getAppEndpoints();
    this.windowService = windowService;
    this.loginToken = "";
    this.characterData = null;
    this.urlLogin = this.APP_ENDPOINTS.urlLogin;
    
    // Import the already registered protocol name
    const { protocolName } = require('../protocol-register');
    this.protocolName = protocolName;
    
    this.apiServer = null;
  }


  /**
   * Configures the protocol to handle authentication callbacks
   */
  setProtocol() {
    try {
      protocol.registerStringProtocol(this.protocolName, (request) => {
        try {
          const parsedUrl = new URL(request.url);
          
          if (parsedUrl.protocol !== this.protocolName + ':' || parsedUrl.host !== 'auth-callback') {
            console.warn('Intento de acceso no autorizado al protocolo:', request.url);
            this.windowService.runInBrowser("VM.loginError('Unauthorized protocol access')");
            return;
          }

          const token = parsedUrl.searchParams.get('token');
          if (!token) {
            console.warn('Token faltante');
            this.windowService.runInBrowser("VM.loginError('Missing token')");
            return;
          }

          if (!ValidationUtils.isValidJWT(token)) {
            console.warn('Token JWT inválido');
            this.windowService.runInBrowser("VM.loginError('Invalid token')");
            return;
          }

          if (token.length > 2048) {
            console.warn('Token demasiado largo');
            this.windowService.runInBrowser("VM.loginError('Invalid token')");
            return;
          }

          const allowedParams = ['token'];
          for (const [key] of parsedUrl.searchParams) {
            if (!allowedParams.includes(key)) {
              console.warn('Parámetro no permitido detectado:', key);
              this.windowService.runInBrowser("VM.loginError('Invalid parameters')");
              return;
            }
          }

          if (parsedUrl.hash || parsedUrl.search.includes('javascript:') || parsedUrl.search.includes('<script')) {
            console.warn('URL contiene contenido sospechoso');
            this.windowService.runInBrowser("VM.loginError('Invalid URL content')");
            return;
          }
          
          console.log('[DEBUG] Token recibido y validado correctamente');
          this.loginToken = token;
          this.characterData = jwtDecode(token);
          this.windowService.setOnlineOverlayIcon();
          
          if (this.apiServer) {
            this.apiServer.setToken(this.loginToken);
          }
          
          this.windowService.runInBrowser("VM.loginScreenDone("+JSON.stringify(this.characterData)+")");
          
        } catch (error) {
          console.error('Error procesando la solicitud:', error);
          this.windowService.runInBrowser("VM.loginError('Internal Server Error')");
          return;
        }
      });
    } catch (error) {
      console.error('Error inicializando protocolo:', error);
    }
  }

  /**
   * Displays the login screen
   */
  showLoginScreen() {
    if (!this.protocolName) {
      this.windowService.runInBrowser("VM.loginError('Login not enabled')");
      return;
    }
    
    let loginUrl = `${this.urlLogin}?redirect=${this.protocolName}://auth-callback&launcher=true`;
    let _run = `VM.loginScreenViewSet("${loginUrl}")`;
    this.windowService.runInBrowser(_run);
  }

  /**
   * Displays the support screen
   * @param {string} url - Support URL
   */
  showSupportScreen(url) {
    if (!this.loginToken || !ValidationUtils.isValidJWT(this.loginToken)) {
      require('electron').shell.openExternal(url);
    }
    else {
      let _url = this.getSupportUrl();
      let supportUrl = `${_url}&token=${this.loginToken}`;
      let _run = `VM.supportScreenViewSet("${supportUrl}")`;
      this.windowService.runInBrowser(_run);
      this.windowService.resizeWindow(true);
    }
  }

  /**
   * Loads user profile data
   * @param {string} name - Profile name
   * @param {string} type - Type of data to load
   */
  async loadPerfil(name, type, serverID) {
    if (!type || !name) {
      return;
    }

    const URL_ACCOUNT_API = this.APP_ENDPOINTS.endpointAppInfo;
    try {
      const response = await axios.post(URL_ACCOUNT_API, {
        PlayerId: name,
        PlayerDataType: type,
        ServerID: serverID
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Token': this.loginToken
        }
      });
      
      const data = response.data;
      let _run;
      if (type === "notifications") {
        _run = `VM.setDataNotifications(${JSON.stringify(data)})`;
      }
      else if (type === "phone-messages") {
        _run = `VM.setDataPhoneMessages(${JSON.stringify(data)})`;
      }
      else if (type === "stats") {
        _run = `VM.setDataStats(${JSON.stringify(data)})`;
      }

      if (_run) {
        this.windowService.runInBrowser(_run);
      }
        
    } catch (error) {
      console.error('Error fetching profile data:', error);
    }
  }

  /**
   * Sets the API server instance
   * @param {Object} apiServer - API server instance
   */
  setApiServer(apiServer) {
    this.apiServer = apiServer;
    if (this.loginToken) {
      this.apiServer.setToken(this.loginToken);
    }
  }

  /**
   * Gets the current login token
   * @returns {string|null} - Login token or null if no session
   */
  getLoginToken() {
    return this.loginToken;
  }

  /**
   * Gets the current character data
   * @returns {Object|null} - Character data or null if no session
   */
  getCharacterData() {
    return this.characterData;
  }

  /**
   * Gets the custom protocol name
   * @returns {string} - Protocol name
   */
  getProtocolName() {
    return this.protocolName;
  }

  logout() {
    this.loginToken = "";
    this.characterData = null;
    this.windowService.setOfflineOverlayIcon();
    if (this.apiServer) {
      this.apiServer.setToken(this.loginToken);
    }
  }

  getSupportUrl() {
    if (Object.keys(this.characterData).length > 0) {
      if (this.characterData.serverId == "dev") {
        return this.APP_ENDPOINTS.urlSuppor;
      }
      if (this.characterData.serverId == "hub1") {
        return this.APP_ENDPOINTS.urlSupport;
      }
      if (this.characterData.serverId == "hub2") {
        return this.APP_ENDPOINTS.urlSupport2;
      }
      if (this.characterData.serverId == "hub3") {
        return this.APP_ENDPOINTS.urlSupport3;
      }
    }
    else {
      return "https://soporte.gtahub.gg?isLauncher=true";
    }
  }
}

module.exports = AuthService;
