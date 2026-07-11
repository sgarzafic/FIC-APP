# FIC-APP: Gate Guard Visitor Management System

A tablet-based application for gate guards to manage visitor sign-ins and sign-outs across multiple locations.

## Features

- **Location-Based Entry**: Gate guards select location on app start - location persists throughout session
- **Visitor Management**:
  - View current visitors at the selected location only
  - Sign visitors in with automatic date/time capture
  - Sign visitors out with automatic date/time capture
- **Google Drive Integration**: Download and save daily sign-in sheets directly to Google Drive
- **Tablet Optimized**: Responsive design for tablet displays
- **Multi-User**: Support for multiple simultaneous gate guards

## Tech Stack

- **Frontend**: React with responsive design for tablets
- **Backend**: Node.js/Express API
- **Database**: SQLite (for simplicity) or PostgreSQL (for production)
- **State Management**: React Context API
- **Styling**: Tailwind CSS
- **Google Integration**: Google Drive API for document storage

## Project Structure

```
FIC-APP/
├── backend/              # Node.js/Express API server
│   ├── src/
│   │   ├── controllers/  # Request handlers
│   │   ├── routes/       # API endpoints
│   │   ├── models/       # Database models
│   │   ├── middleware/   # Authentication, validation
│   │   ├── services/     # Google Drive, PDF generation
│   │   └── db/           # Database initialization
│   ├── package.json
│   └── .env.example
├── frontend/             # React tablet app
│   ├── public/
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Full-page views
│   │   ├── context/      # React Context for state
│   │   ├── hooks/        # Custom React hooks
│   │   ├── services/     # API client services
│   │   └── App.js
│   ├── package.json
│   └── .env.example
├── database/
│   └── schema.sql        # Database schema
└── docs/                 # Documentation
```

## Getting Started

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Add your Google Drive API credentials to .env
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm start
```

## API Endpoints

- `GET /api/locations` - List all locations
- `POST /api/visitors` - Create new visitor sign-in
- `GET /api/visitors?location_id=X&date=YYYY-MM-DD` - Get visitors for location and date
- `PUT /api/visitors/:id/sign-out` - Sign out a visitor
- `POST /api/reports/export-to-drive` - Export daily sign-in sheet to Google Drive
- `GET /api/reports/daily?location_id=X&date=YYYY-MM-DD` - Download daily sign-in sheet as CSV/PDF

## Database Schema

- **locations**: Store location names and IDs
- **visitors**: Visitor entries with sign-in/sign-out times
- **users**: Gate guard user accounts

## Usage Flow

1. App opens with location selection screen (large buttons for each location)
2. Gate guard taps location button - location is now selected for entire session
3. Main screen shows only visitors for that location
4. Can sign in new visitors or sign out existing visitors
5. Times are automatically recorded
6. Download/export daily reports to Google Drive with one tap
7. Reports saved with location name and date in folder structure

## Google Drive Integration

- Reports saved to dedicated "FIC-APP Reports" folder in Google Drive
- Organized by location and date
- Automatic CSV and PDF export options
- Link to report provided after export
