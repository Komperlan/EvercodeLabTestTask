const { appName } = require("./config");

function createLogger(name = appName) {
  return function log(message) {
    console.log(`[${name}] ${message}`);
  };
}

module.exports = createLogger;
