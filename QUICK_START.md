# Quick Start Guide - Run FIC-APP Locally

## Prerequisites

Make sure you have installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **Git** - [Download here](https://git-scm.com/)
- A code editor (VS Code recommended)

## Step 1: Clone the Repository

```bash
git clone https://github.com/sgarzafic/FIC-APP.git
cd FIC-APP
```

## Step 2: Backend Setup

### Open Terminal 1 - Backend

```bash
cd backend
npm install
```

**Copy environment file:**
```bash
cp .env.example .env
```

**Edit `.env` if needed** (optional for local testing):
```
PORT=5000
NODE_ENV=development
DATABASE_URL=./visitors.sqlite3
CORS_ORIGIN=http://localhost:3000
```

**Start backend server:**
```bash
npm run dev
```

You should see:
```
✓ Configuration loaded from config.json
✓ Database connected: ./visitors.sqlite3
✓ Table created: locations
✓ Table created: users
✓ Table created: visitors
✓ Location seeded: Main Gate
✓ Location seeded: South Gate
✓ Location seeded: North Gate
✓ Location seeded: Loading Dock
✓ User seeded: John Smith
✓ User seeded: Maria Garcia
✓ User seeded: Ahmed Hassan

✓ Application initialized successfully

🚀 Server running on http://localhost:5000
```

## Step 3: Frontend Setup

### Open Terminal 2 - Frontend

From the root `FIC-APP` directory:

```bash
cd frontend
npm install
```

**Copy environment file:**
```bash
cp .env.example .env
```

**Edit `.env`:**
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

**Start frontend:**
```bash
npm start
```

Your browser should automatically open to **http://localhost:3000**

If not, manually visit: **http://localhost:3000**

## Step 4: Test the App

### You should see:

1. **Location Selection Screen** with 4 large buttons:
   - Main Gate 🚪
   - South Gate 🚧
   - North Gate 🚧
   - Loading Dock 📦

2. **Click any location** → Main dashboard loads

3. **On the dashboard:**
   - Current Visitors list (empty at start)
   - "+ Sign In Visitor" button
   - Export to Google Drive button
   - Change Location button (top right)

4. **Test Sign In:**
   - Click "+ Sign In Visitor"
   - Fill in form:
     - First Name: John
     - Last Name: Doe
     - Company: ABC Corp
     - Phone: 555-1234
     - Purpose: Meeting
   - Click "Sign In"
   - Visitor appears in the list with auto-generated time

5. **Test Sign Out:**
   - Click red "Sign Out" button on visitor card
   - Visitor moves to "Checked Out Today" section

6. **Test Export:**
   - Click "Save to Google Drive" or "Download CSV"
   - (Note: Google Drive needs setup - see GOOGLE_DRIVE_SETUP.md)

## Troubleshooting

### "Port 5000 already in use"
```bash
# Kill process on port 5000
# On Mac/Linux:
lsof -ti:5000 | xargs kill -9

# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### "npm: command not found"
- Node.js not installed. [Download and install it](https://nodejs.org/)

### "Cannot find module"
```bash
# Make sure you're in the right directory
cd backend  # or cd frontend
npm install  # reinstall dependencies
```

### "CORS Error"
- Make sure backend is running on http://localhost:5000
- Make sure `CORS_ORIGIN=http://localhost:3000` in backend `.env`

### Backend won't start
- Delete `visitors.sqlite3` file and try again
- Make sure `config.json` is in the root directory

## Next Steps

### After Testing Locally:

1. **Set up Google Drive Integration** (Optional)
   - Follow `docs/GOOGLE_DRIVE_SETUP.md`

2. **Deploy to Cloud** (When ready)
   - Backend to Render.com or Railway
   - Frontend to Vercel or Netlify

3. **Customize the App**
   - Edit `config.json` to add your own locations
   - Change colors in `branding` section
   - Disable/enable features

## Useful Commands

### Backend
```bash
cd backend
npm run dev      # Start with nodemon (auto-restart)
npm start        # Start normally
npm test         # Run tests
```

### Frontend
```bash
cd frontend
npm start        # Start development server
npm build        # Create production build
npm test         # Run tests
```

## File Structure Reference

```
FIC-APP/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── configLoader.js      # Loads config.json
│   │   │   └── databaseInitializer.js
│   │   ├── middleware/
│   │   │   └── config.js
│   │   └── index-example.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── hooks/
│   │   │   └── useConfig.js        # Config hooks
│   │   ├── App.js
│   │   └── App-with-config.js
│   ├── .env.example
│   └── package.json
├── config.json                      # Main configuration file
├── database/
│   └── schema.sql
└── docs/
    ├── API.md
    ├── CONFIG_USAGE.md
    └── GOOGLE_DRIVE_SETUP.md
```

## Need Help?

Check these files:
- `docs/API.md` - API endpoint documentation
- `docs/CONFIG_USAGE.md` - How to use config system
- `docs/GOOGLE_DRIVE_SETUP.md` - Google Drive integration
- `README.md` - Project overview

---

**Happy testing! 🎉**
