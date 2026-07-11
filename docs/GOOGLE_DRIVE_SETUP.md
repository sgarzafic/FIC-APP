# Google Drive Integration Setup

## Overview

The FIC-APP exports daily visitor sign-in sheets to Google Drive automatically. This guide explains how to set up the Google Drive API integration.

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (name: "FIC-APP" or similar)
3. Enable the Google Drive API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Drive API"
   - Click "Enable"

## Step 2: Create Service Account (Recommended for Automated Uploads)

1. In Google Cloud Console, go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "Service Account"
3. Fill in the service account name and description
4. Click "Create and Continue"
5. Skip the optional steps and click "Done"
6. Click on the created service account
7. Go to "Keys" tab
8. Click "Add Key" > "Create new key"
9. Choose JSON format
10. Click "Create" - this downloads the key file
11. Save this file as `google-service-account-key.json` in the backend directory

## Step 3: Configure Environment Variables

In `backend/.env`, add:

```
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_KEY=./google-service-account-key.json
```

## Step 4: Create Google Drive Folder

1. In your Google Drive, create a folder named "FIC-APP Reports"
2. Right-click and share it with your service account email (from Step 2)
3. Grant "Editor" access
4. Note the folder ID from the URL: `https://drive.google.com/drive/folders/{FOLDER_ID}`
5. Add to `backend/.env`:

```
GOOGLE_DRIVE_REPORTS_FOLDER_ID=your-folder-id-here
```

## Step 5: Backend Service Implementation

The backend will automatically:

1. Create a subfolder for each location (if it doesn't exist)
2. Create a subfolder for each date
3. Generate a CSV file with visitor data
4. Upload to Google Drive
5. Return the file link to the frontend

## API Endpoint

```
POST /api/reports/export-to-drive

Request Body:
{
  "location_id": 1,
  "location_name": "Main Gate",
  "date": "2026-07-11"
}

Response:
{
  "success": true,
  "fileId": "google-file-id",
  "fileUrl": "https://drive.google.com/file/d/...",
  "fileName": "Main Gate - 2026-07-11.csv",
  "folderPath": "FIC-APP Reports/Main Gate/2026-07-11"
}
```

## Folder Structure in Google Drive

```
FIC-APP Reports/
├── Main Gate/
│   ├── 2026-07-11/
│   │   └── Main Gate - 2026-07-11.csv
│   └── 2026-07-10/
│       └── Main Gate - 2026-07-10.csv
├── South Gate/
│   └── 2026-07-11/
│       └── South Gate - 2026-07-11.csv
└── ...
```

## File Format

The CSV file contains:

| Visitor Name | Company | Purpose | Phone | Sign In Time | Sign Out Time | Duration |
|---|---|---|---|---|---|---|
| John Doe | ABC Corp | Meeting | 555-1234 | 09:00 | 10:30 | 1h 30m |
| Jane Smith | XYZ Inc | Delivery | | 10:15 | | Currently In |

## Troubleshooting

### Permission Denied Error

- Ensure the service account email has editor access to the FIC-APP Reports folder
- Verify the service account key file is in the correct location

### Folder ID Not Found

- Make sure `GOOGLE_DRIVE_REPORTS_FOLDER_ID` is set correctly in `.env`
- You can find the ID in the folder URL after `/folders/`

### Upload Fails

- Check that the Google Drive API is enabled in your Google Cloud project
- Verify the service account has quota available
