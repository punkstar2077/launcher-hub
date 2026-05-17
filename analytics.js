const https = require('https');
const { app } = require('electron');

class Analytics {
  constructor() {
    this.trackingId = 'G-M7L17GN25T';
    this.apiKey = '4i8-8rBsR2i6Rg0JUtOYCA';
    this.clientId = this.generateClientId();
    this.debug = false;
  }

  generateClientId() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }

  async trackEvent(eventName, eventParams = {}) {
    if (!this.apiKey) {
      console.error('GA4_API_KEY no está configurada. Los eventos no se enviarán a Analytics.');
      return false;
    }

    const data = {
      client_id: this.clientId,
      events: [{
        name: eventName,
        params: {
          ...eventParams,
          app_name: app.getName(),
          app_version: app.getVersion(),
          os: process.platform,
          source: 'GTAHUB-launcher'
        }
      }]
    };

    try {
      const success = await this.sendToGA4(data);
      if (this.debug) {
        console.log(`Evento ${eventName} ${success ? 'enviado' : 'falló al enviar'} a GA4`, data);
      }
      return success;
    } catch (error) {
      console.error(`Error al enviar evento ${eventName} a GA4:`, error);
      return false;
    }
  }

  sendToGA4(payload) {
    return new Promise((resolve, reject) => {
      const data = JSON.stringify(payload);
      const options = {
        hostname: 'www.google-analytics.com',
        path: `/mp/collect?measurement_id=${this.trackingId}&api_secret=${this.apiKey}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': data.length
        }
      };

      const req = https.request(options, (res) => {
        let responseData = '';

        res.on('data', (chunk) => {
          responseData += chunk;
        });

        res.on('end', () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(true);
          } else {
            reject(new Error(`GA4 respondió con código ${res.statusCode}: ${responseData}`));
          }
        });
      });

      req.on('error', (err) => {
        reject(err);
      });

      req.write(data);
      req.end();
    });
  }
}

module.exports = new Analytics();