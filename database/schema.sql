-- Locations table
CREATE TABLE IF NOT EXISTS locations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Gate Guard Users table
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  role TEXT DEFAULT 'guard',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Visitors table
CREATE TABLE IF NOT EXISTS visitors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  location_id INTEGER NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  purpose TEXT,
  phone TEXT,
  company TEXT,
  sign_in_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  sign_out_time TIMESTAMP,
  signed_in_by INTEGER,
  signed_out_by INTEGER,
  is_checked_out BOOLEAN DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (location_id) REFERENCES locations(id),
  FOREIGN KEY (signed_in_by) REFERENCES users(id),
  FOREIGN KEY (signed_out_by) REFERENCES users(id)
);

-- Create indexes for better query performance
CREATE INDEX idx_visitors_location_id ON visitors(location_id);
CREATE INDEX idx_visitors_sign_in_date ON visitors(DATE(sign_in_time));
CREATE INDEX idx_visitors_is_checked_out ON visitors(is_checked_out);
CREATE INDEX idx_visitors_location_signin ON visitors(location_id, DATE(sign_in_time));

-- Sample data
INSERT INTO locations (name, description) VALUES
  ('Main Gate', 'Main entrance gate'),
  ('South Gate', 'South side entrance'),
  ('North Gate', 'North side entrance'),
  ('Loading Dock', 'Loading and delivery area');

INSERT INTO users (name, email, role) VALUES
  ('John Smith', 'john.smith@company.com', 'guard'),
  ('Maria Garcia', 'maria.garcia@company.com', 'guard'),
  ('Ahmed Hassan', 'ahmed.hassan@company.com', 'guard');
