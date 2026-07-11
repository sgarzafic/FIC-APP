/**
 * Example Backend Index File
 * Shows how to use config loader and database initializer
 */

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const configLoader = require('./config/configLoader');
const databaseInitializer = require('./config/databaseInitializer');
const { attachConfig } = require('./middleware/config');

const app = express();

// Middleware
app.use(cors({ origin: configLoader.get('api.corsOrigin', '*') }));
app.use(express.json());
app.use(attachConfig);

// Initialize Database
async function initializeApp() {
  try {
    // Connect to database
    const dbPath = configLoader.get('database.name', './visitors.sqlite3');
    await databaseInitializer.init(dbPath);

    // Create tables
    await databaseInitializer.createTables();

    // Seed initial data
    await databaseInitializer.seedData();

    console.log('\n✓ Application initialized successfully\n');
  } catch (error) {
    console.error('✗ Failed to initialize application:', error);
    process.exit(1);
  }
}

// Routes
app.get('/api/config', (req, res) => {
  res.json(req.config.getAll());
});

app.get('/api/locations', (req, res) => {
  const locations = req.config.getLocations();
  res.json(locations);
});

app.get('/api/gate-guards', (req, res) => {
  const guards = req.config.getGateGuards();
  res.json(guards);
});

app.get('/api/branding', (req, res) => {
  const branding = req.config.getBranding();
  res.json(branding);
});

app.get('/api/features', (req, res) => {
  const features = req.config.getFeatures();
  res.json(features);
});

app.get('/api/theme/:themeName', (req, res) => {
  const theme = req.config.getTheme(req.params.themeName);
  res.json(theme);
});

// Start server
const PORT = configLoader.get('api.port', process.env.PORT || 5000);

initializeApp().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}).catch(error => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

module.exports = app;
