/**
 * Frontend Config Hook
 * React hook to access configuration throughout the app
 */

import { createContext, useContext, useState, useEffect } from 'react';

const ConfigContext = createContext(null);

/**
 * Config Provider Component
 * Wrap your app with this provider to access config
 */
export function ConfigProvider({ children }) {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      setLoading(true);
      const response = await fetch('/config.json');
      const data = await response.json();
      setConfig(data);
    } catch (err) {
      console.error('Failed to load config:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ConfigContext.Provider value={{ config, loading, error }}>
      {children}
    </ConfigContext.Provider>
  );
}

/**
 * Hook to use config in components
 */
export function useConfig() {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig must be used within ConfigProvider');
  }
  return context;
}

/**
 * Hook to get specific config value by path
 * @example useConfigValue('api.baseURL')
 */
export function useConfigValue(path, defaultValue = null) {
  const { config } = useConfig();

  if (!config) return defaultValue;

  const keys = path.split('.');
  let value = config;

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
 * Hook to get branding configuration
 */
export function useBranding() {
  return useConfigValue('branding', {});
}

/**
 * Hook to get API configuration
 */
export function useAPI() {
  return useConfigValue('api', {});
}

/**
 * Hook to get all locations
 */
export function useLocations() {
  return useConfigValue('locations', []);
}

/**
 * Hook to get all gate guards
 */
export function useGateGuards() {
  return useConfigValue('gateGuards', []);
}

/**
 * Hook to get settings
 */
export function useSettings() {
  return useConfigValue('settings', {});
}

/**
 * Hook to get feature flags
 */
export function useFeatures() {
  return useConfigValue('features', {});
}

/**
 * Hook to check if feature is enabled
 */
export function useFeatureEnabled(featurePath) {
  const features = useFeatures();
  const keys = featurePath.split('.');
  let value = features;

  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      return false;
    }
  }

  return value === true;
}

/**
 * Hook to get theme
 */
export function useTheme(themeName = 'light') {
  return useConfigValue(`theme.${themeName}`, {});
}

/**
 * Hook to get notifications
 */
export function useNotifications() {
  return useConfigValue('notifications', {});
}

/**
 * Hook to get validation rules
 */
export function useValidation() {
  return useConfigValue('validation', {});
}

/**
 * Hook to get Google Drive config
 */
export function useGoogleDrive() {
  return useConfigValue('googleDrive', {});
}
