/**
* Utilities for data validation
*/
class ValidationUtils {
  static jwtRegex = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

  /**
   * Validates whether a JWT token is valid
   * @param {string} token - JWT token to validate
   * @returns {boolean} - True if the token is valid
   */
  static isValidJWT(token) {
    try {
      if (!token || typeof token !== 'string') {
        return false;
      }

      if (!this.jwtRegex.test(token)) {
        return false;
      }

      const parts = token.split('.');
      if (parts.length !== 3) {
        return false;
      }

      if (!parts[0] || !parts[1] || !parts[2]) {
        return false;
      }

      if (parts[0].length > 200 || parts[1].length > 1000 || parts[2].length > 200) {
        return false;
      }

      try {
        const header = JSON.parse(atob(parts[0].replace(/-/g, '+').replace(/_/g, '/')));
        const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));

        if (!header.alg || !header.typ) {
          console.warn('JWT token without a valid header');
          return false;
        }

        if (!payload.exp) {
          console.warn('JWT token without expiration date');
          return false;
        }

        const now = Math.floor(Date.now() / 1000);
        if (payload.exp < now) {
          console.warn('Expired JWT token');
          return false;
        }

        return true;

      } catch (decodeError) {
        console.warn('Error decoding JWT:', decodeError.message);
        return false;
      }

    } catch (error) {
      console.warn('Error validating JWT:', error.message);
      return false;
    }
  }

  /**
   * Reports an error to the console and UI
   * @param {Error} err - Error to report
   * @param {string} text - Descriptive error text
   * @param {BrowserWindow} win - Window where the error is shown
   */
  static reportError(err, text, win) {
    console.log("Error " + text + ":");
    console.log(err);
    if (win && win.webContents) {
      win.webContents.executeJavaScript(
        "alert(" + JSON.stringify(err.toString()) + ")"
      );
      win.webContents.executeJavaScript("VM.setLoadingGame(false)");
    }
  }
}

module.exports = ValidationUtils;
