# Using Configuration in FIC-APP

## Backend Configuration Setup

### 1. Load Config in Your Backend

```javascript
const configLoader = require('./config/configLoader');

// Get entire config
const config = configLoader.getAll();

// Get specific values
const apiUrl = configLoader.get('api.baseURL');
const locations = configLoader.getLocations();
const primaryColor = configLoader.get('branding.primaryColor');
```

### 2. Initialize Database from Config

```javascript
const databaseInitializer = require('./config/databaseInitializer');

// Initialize database
await databaseInitializer.init('./visitors.sqlite3');

// Create tables from config schema
await databaseInitializer.createTables();

// Seed initial data (locations, users)
await databaseInitializer.seedData();
```

### 3. Attach Config to Express Middleware

```javascript
const { attachConfig } = require('./middleware/config');

app.use(attachConfig);

// Now in your routes:
app.get('/api/locations', (req, res) => {
  const locations = req.config.getLocations();
  res.json(locations);
});
```

### 4. Useful Backend Config Methods

```javascript
// Get by dot notation path
configLoader.get('settings.ui.refreshInterval'); // 30000

// Get specific entities
configLoader.getLocationById(1);
configLoader.getGateGuardById(2);

// Get feature flags
configLoader.isFeatureEnabled('features.reporting.csvDownload');

// Get validation rules
const rules = configLoader.getValidation();
```

---

## Frontend Configuration Setup

### 1. Wrap App with ConfigProvider

```jsx
import { ConfigProvider } from './hooks/useConfig';

function App() {
  return (
    <ConfigProvider>
      <YourAppComponents />
    </ConfigProvider>
  );
}
```

### 2. Use Config in Components

```jsx
import { useConfig, useConfigValue, useBranding, useLocations } from './hooks/useConfig';

function MyComponent() {
  // Get entire config
  const { config, loading, error } = useConfig();
  
  // Get specific value
  const apiUrl = useConfigValue('api.baseURL');
  
  // Get branding
  const branding = useBranding();
  
  // Get locations
  const locations = useLocations();
  
  if (loading) return <div>Loading config...</div>;
  if (error) return <div>Error loading config</div>;
  
  return (
    <div style={{ color: branding.textPrimary }}>
      {/* Use config values */}
    </div>
  );
}
```

### 3. Use Config Hooks

```jsx
import {
  useAPI,
  useSettings,
  useFeatures,
  useFeatureEnabled,
  useTheme,
  useNotifications,
  useGoogleDrive
} from './hooks/useConfig';

// In your components:
const features = useFeatures();
const isGoogleDriveEnabled = useFeatureEnabled('integrations.googleDrive.enabled');
const theme = useTheme('light');
const notifications = useNotifications();
```

### 4. Style Components with Config

```jsx
function LocationButton({ location }) {
  const branding = useBranding();
  
  return (
    <button
      style={{
        backgroundColor: branding.primaryColor,
        color: branding.cardBackground,
        borderRadius: branding.borderRadius,
        boxShadow: branding.shadowMedium
      }}
    >
      {location.name}
    </button>
  );
}
```

### 5. Validate Form Inputs with Config

```jsx
function SignInForm() {
  const validation = useValidation();
  const { firstName } = validation;
  
  const handleFirstName = (e) => {
    const value = e.target.value;
    if (value.length < firstName.minLength) {
      // Show validation error
    }
  };
  
  return <input onChange={handleFirstName} />;
}
```

---

## Config File Structure

The `config.json` file is organized as follows:

```json
{
  "app": { ... },                // App metadata
  "branding": { ... },           // Colors, fonts, styling
  "api": { ... },                // API configuration
  "database": { ... },           // Database schema
  "locations": [ ... ],          // All gate locations
  "gateGuards": [ ... ],         // Gate guard users
  "settings": { ... },           // UI, tablet, feature settings
  "googleDrive": { ... },        // Google Drive integration
  "validation": { ... },         // Form validation rules
  "csvExport": { ... },          // CSV export config
  "notifications": { ... },      // Notification messages
  "security": { ... },           // Security settings
  "features": { ... },           // Feature flags
  "integrations": { ... },       // Integration settings
  "theme": { ... }               // Light/dark theme colors
}
```

---

## Common Use Cases

### Change All Colors Globally

Just edit `config.json`:

```json
"branding": {
  "primaryColor": "#new-color",
  "secondaryColor": "#new-color"
}
```

All components using `useBranding()` will automatically update!

### Enable/Disable Features

```json
"features": {
  "reporting": {
    "googleDriveExport": true,
    "csvDownload": true,
    "pdfExport": false
  }
}
```

Then in your component:

```jsx
if (useFeatureEnabled('reporting.csvDownload')) {
  // Show CSV download button
}
```

### Add New Locations

Just add to the `locations` array in `config.json`:

```json
"locations": [
  { "id": 5, "name": "West Gate", "description": "Western entrance" }
]
```

### Update Validation Rules

```json
"validation": {
  "firstName": {
    "minLength": 3,
    "maxLength": 50
  }
}
```

---

## Best Practices

1. **Use specific hooks** - Instead of `useConfig()`, use `useBranding()`, `useLocations()`, etc.
2. **Handle loading states** - Check for loading and error states when using config
3. **Don't mutate config** - The config is read-only, changes won't persist
4. **Use dot notation** - For deeply nested values: `useConfigValue('settings.ui.refreshInterval')`
5. **Feature flags** - Use feature flags to safely enable/disable functionality
6. **Environment variables** - Override config values with environment variables in production
