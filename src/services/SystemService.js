const axios = require('axios');

/**
* Service to manage app endpoints, notifications and logs
*/
class SystemService {
  constructor(windowService, AuthService) {
    this.windowService = windowService;
    this.authService = AuthService;
    this.statusLogs = false;
    this.APP_ENDPOINTS_URL = 'https://api-whitelist.gtahub.gg/endpoints';
    this.APP_ENDPOINTS_AUTHORIZATION_PUBLIC = 'IVUIyMDIzMDEwMjIyN';
    this.URL_NOTIFICATIONS_AUTHORIZATION_PUBLIC = '3IixsSsCgJ';
    this.APP_ENDPOINTS = null;
    this.server_id = '';
  }

  /**
   * Initializes the service
   */
  async initialize() {
    await this.getEndpoints();
    if (this.APP_ENDPOINTS && this.APP_ENDPOINTS.logsEnabled == "true") {
      this.statusLogs = true;
    }
  }

  /**
   * Gets the endpoints from the server
   */
  async getEndpoints() {
    try {
      const response = await axios.get(this.APP_ENDPOINTS_URL, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': this.APP_ENDPOINTS_AUTHORIZATION_PUBLIC
        }
      });
      if (response.status === 200) {
        this.APP_ENDPOINTS = response.data;
        return true;
      } else {
        console.error('Error fetching endpoints:', response.status);
        return false;
      }
    } catch (error) {
      console.error('Error fetching endpoints:', error);
      return false;
    }
  }

  
  async getNotifications() {
    if (!this.APP_ENDPOINTS.endpointAppNotifications) { return false; }
    const URL_NOTIFICATIONS = this.APP_ENDPOINTS.endpointAppNotifications;
    try {
      const response = await axios.post(URL_NOTIFICATIONS, {}, {
        headers: {
          'Content-Type': 'application/json',
          'Token': this.URL_NOTIFICATIONS_AUTHORIZATION_PUBLIC
        }
      });
      if (response.status === 200) {
        this.windowService.runInBrowser(`VM.setNotifications(${JSON.stringify(response.data)})`);
        return true;
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
      return false;
    }
  }

  /**
   * Sets the server ID
   * @param {string} id - Server ID
   */
  setServerId(id) {
    this.server_id = id;
  }

  /**
   * Gets the server ID
   * @returns {string} - Server ID
   */
  getServerId() {
    return this.server_id;
  }

  /**
   * Gets the app endpoints
   * @returns {Object} - App endpoints
   */
  getAppEndpoints() {
    return this.APP_ENDPOINTS;
  }

  /**
   * Sets the auth service
   * @param {AuthService} authService - Auth service
   */
  setAuthService(authService) {
    this.authService = authService;
  }

  /**
   * Sends logs to the server
   * @param {number} errorCode - Error code
   * @param {string} ragempClientDataPath - Path to RAGEMP logs
   * @param {Function} frontLoaderCallback - Function to update the loader state
   */
  async sendLogs(errorCode, ragempClientDataPath, frontLoaderCallback) {
    try {
      frontLoaderCallback(true);
      const [
        main_logs,
      ] = await Promise.all([
        this.getLogFile(ragempClientDataPath + "/main_logs.txt"),
      ]);

      const characterData = this.authService ? this.authService.getCharacterData() : null;
      const logIdentifier = this.buildLogIdentifier();
      const logData = {
        logId: logIdentifier,
        action: 'close_rage_error.' + errorCode,
        server_id: this.server_id,
        user: characterData ? characterData : "Unknown",
        main_logs: main_logs || "No logs found",
        timestamp: new Date().toISOString() 
      };
      const logDataString = JSON.stringify(logData);

      await this.sendLogsPost({
        log_id: logIdentifier,
        log: logDataString
      }, frontLoaderCallback);
      
    } catch (error) {
      console.error('[ERROR] Error sending logs:', error.message);
      frontLoaderCallback(false);
    }
  }

  /**
   * Sends logs to the server via POST
   * @param {Object} data - Data to send
   * @param {Function} frontLoaderCallback - Function to update the loader state
   */
  async sendLogsPost(data, frontLoaderCallback) {
    try {
      console.log('[INFO] Sending logs to server...');
      const response = await axios.post(this.APP_ENDPOINTS.endpointAppLogs, data);
      if (response.status === 200) {
        console.log('[INFO] Logs uploaded successfully!');
        frontLoaderCallback(false);
      } else {
        console.error('[ERROR] Error uploading file:', response.status);
        frontLoaderCallback(false);
      }
    } catch (error) {
      console.error('[ERROR] Error sending logs on sendLogsPost:', error.message);
      frontLoaderCallback(false);
      throw error;
    }
  }

  /**
   * Reads a log file
   * @param {string} path - File path
   * @returns {Promise<string>} - File contents
   */
  async getLogFile(path) {
    return new Promise((resolve) => {
      require('fs').readFile(path, "utf8", (err, data) => {
        if (err) return resolve('');
        resolve(data);
      });
    });
  }

  /**
   * Builds a non-hardware identifier for log uploads
   * @returns {string} - Anonymous log identifier
   */
  buildLogIdentifier() {
    const serverId = this.server_id || 'unknown-server';
    return `${serverId}__${Date.now()}`;
  }

  /**
   * Checks if logs are enabled
   * @returns {boolean} - Logs status
   */
  areLogsEnabled() {
    return this.statusLogs;
  }
}

module.exports = SystemService;
