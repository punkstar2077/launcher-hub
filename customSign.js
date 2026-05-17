'use strict';

exports.default = async function(configuration) {
  if (configuration.path) {
    if (!configuration.path.includes("GTAHub Launcher")) {
      console.log("Error: File is not launcher file: " + configuration.path);
      return;
    }

    console.log("Signing file.... -> " + configuration.path);

    try {
      const result = require("child_process").execSync(
        `smctl sign --keypair-alias=key_1015592813 --input "${String(configuration.path)}"`,
        { encoding: 'utf-8' }
      );
      
      console.log("Command output:", result);
    } catch (error) {
      console.error(`Error: ${error.message}`);
    }
  }
};