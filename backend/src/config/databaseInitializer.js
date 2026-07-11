/**
 * Backend Database Initializer
 * Uses config.json to initialize the database schema
 */

const sqlite3 = require('sqlite3').verbose();
const configLoader = require('./configLoader');

class DatabaseInitializer {
  constructor() {
    this.db = null;
  }

  /**
   * Initialize database connection
   */
  init(dbPath) {
    return new Promise((resolve, reject) => {
      this.db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
          console.error('✗ Database connection error:', err);
          reject(err);
        } else {
          console.log(`✓ Database connected: ${dbPath}`);
          resolve(this.db);
        }
      });
    });
  }

  /**
   * Create tables based on config schema
   */
  async createTables() {
    const database = configLoader.getDatabase();
    const tables = database.tables || [];

    for (const table of tables) {
      await this.createTable(table);
    }
  }

  /**
   * Create a single table
   */
  createTable(tableConfig) {
    return new Promise((resolve, reject) => {
      const { name, columns } = tableConfig;
      
      let columnDefs = columns.map(col => {
        let def = `${col.name} ${col.type}`;
        if (col.foreignKey) {
          def += ` REFERENCES ${col.foreignKey}`;
        }
        return def;
      }).join(',\n  ');

      const sql = `CREATE TABLE IF NOT EXISTS ${name} (\n  ${columnDefs}\n)`;
      
      this.db.run(sql, (err) => {
        if (err) {
          console.error(`✗ Failed to create table ${name}:`, err);
          reject(err);
        } else {
          console.log(`✓ Table created: ${name}`);
          resolve();
        }
      });
    });
  }

  /**
   * Seed initial data from config
   */
  async seedData() {
    const locations = configLoader.getLocations();
    const gateGuards = configLoader.getGateGuards();

    // Seed locations
    for (const location of locations) {
      await this.insertLocation(location);
    }

    // Seed gate guards
    for (const guard of gateGuards) {
      await this.insertUser(guard);
    }
  }

  /**
   * Insert location
   */
  insertLocation(location) {
    return new Promise((resolve, reject) => {
      const sql = `INSERT OR IGNORE INTO locations (id, name, description, created_at) 
                   VALUES (?, ?, ?, CURRENT_TIMESTAMP)`;
      
      this.db.run(sql, [location.id, location.name, location.description], (err) => {
        if (err) {
          console.error(`✗ Failed to insert location ${location.name}:`, err);
          reject(err);
        } else {
          console.log(`✓ Location seeded: ${location.name}`);
          resolve();
        }
      });
    });
  }

  /**
   * Insert user/gate guard
   */
  insertUser(user) {
    return new Promise((resolve, reject) => {
      const sql = `INSERT OR IGNORE INTO users (id, name, email, role, created_at, updated_at) 
                   VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`;
      
      this.db.run(sql, [user.id, user.name, user.email, user.role], (err) => {
        if (err) {
          console.error(`✗ Failed to insert user ${user.name}:`, err);
          reject(err);
        } else {
          console.log(`✓ User seeded: ${user.name}`);
          resolve();
        }
      });
    });
  }

  /**
   * Close database connection
   */
  close() {
    return new Promise((resolve, reject) => {
      if (this.db) {
        this.db.close((err) => {
          if (err) reject(err);
          else {
            console.log('✓ Database connection closed');
            resolve();
          }
        });
      } else {
        resolve();
      }
    });
  }
}

module.exports = new DatabaseInitializer();
