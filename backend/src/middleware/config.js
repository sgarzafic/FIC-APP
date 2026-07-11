/**
 * Backend Middleware
 * Middleware to attach config to all requests
 */

const configLoader = require('../config/configLoader');

/**
 * Attach configuration to request object
 */
function attachConfig(req, res, next) {
  req.config = configLoader;
  next();
}

module.exports = { attachConfig };
