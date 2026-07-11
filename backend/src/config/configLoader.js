/**
 * Config Loader
 * Loads and manages the application configuration from config.json
 */

const fs = require('fs');
const path = require('path');

class ConfigLoader {
  constructor(configPath = 'config.json') {
    this.configPath = path.resolve(configPath);
    this.config = null;
    this.load();
  }

  /**
   * Load configuration from file
   */
  load() {
    try {
      const configFile = fs.readFileSync(this.configPath, 'utf8');
      this.config = JSON.parse(configFile);
      console.log(`✓ Configuration loaded from ${this.configPath}`);
      return this.config;
    } catch (error) {
      console.error(`✗ Failed to load configuration: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get entire configuration
   */
  getAll() {
    return this.config;
  }

  /**
   * Get value by dot notation path
   * @example get('api.baseURL') returns 'http://localhost:5000/api'
   */
  get(path, defaultValue = null) {
    const keys = path.split('.');
    let value = this.config;

    for (const key of keys) {
      if (value && typeof value === 'object' && key in value) {
        value = value[key];
      } else {
        return defaultValue;
      }
    }

    return value;
  }

  /**
   * Get app configuration
   */
  getApp() {
    return this.get('app', {});
  }

  /**
   * Get branding configuration
   */
  getBranding() {
    return this.get('branding', {});
  }

  /**
   * Get API configuration
   */
  getAPI() {
    return this.get('api', {});
  }

  /**
   * Get database configuration
   */
  getDatabase() {
    return this.get('database', {});
  }

  /**
   * Get all locations
   */
  getLocations() {
    return this.get('locations', []);
  }

  /**
   * Get location by ID
   */
  getLocationById(id) {
    const locations = this.getLocations();
    return locations.find(loc => loc.id === id) || null;
  }

  /**
   * Get all gate guards
   */
  getGateGuards() {
    return this.get('gateGuards', []);
  }

  /**
   * Get gate guard by ID
   */
  getGateGuardById(id) {
    const guards = this.getGateGuards();
    return guards.find(guard => guard.id === id) || null;
  }

  /**
   * Get settings
   */
  getSettings() {
    return this.get('settings', {});
  }

  /**
   * Get Google Drive configuration
   */
  getGoogleDrive() {
    return this.get('googleDrive', {});
  }

  /**
   * Get validation rules
   */
  getValidation() {
    return this.get('validation', {});
  }

  /**
   * Get CSV export configuration
   */
  getCSVExport() {
    return this.get('csvExport', {});
  }

  /**
   * Get feature flags
   */
  getFeatures() {
    return this.get('features', {});
  }

  /**
   * Get integrations configuration
   */
  getIntegrations() {
    return this.get('integrations', {});
  }

  /**
   * Get theme configuration
   */
  getTheme(themeName = 'light') {
    return this.get(`theme.${themeName}`, {});
  }

  /**
   * Check if feature is enabled
   */
  isFeatureEnabled(featurePath) {
    return this.get(`features.${featurePath}`, false) === true;
  }

  /**
   * Get notifications configuration
   */
  getNotifications() {
    return this.get('notifications', {});
  }

  /**
   * Reload configuration from file
   */
  reload() {
    return this.load();
  }

  /**
   * Export configuration as JSON string
   */
  toJSON() {
    return JSON.stringify(this.config, null, 2);
  }
}

// Create singleton instance
const configLoader = new ConfigLoader();

module.exports = configLoader;
module.exports.ConfigLoader = ConfigLoader;
