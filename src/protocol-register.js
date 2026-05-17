const { protocol } = require('electron');

const protocolName = 'launcher-gtahub';

protocol.registerSchemesAsPrivileged([
  {
    scheme: protocolName,
    privileges: {
      secure: false,
      standard: false,
      bypassCSP: true,
      allowServiceWorkers: false,
      supportFetchAPI: true,
      corsEnabled: false
    }
  }
]);

module.exports = {
  protocolName
};
