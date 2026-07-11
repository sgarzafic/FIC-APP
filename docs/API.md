# FIC-APP API Documentation

## Base URL

```
http://localhost:5000/api
```

## Endpoints

### Locations

#### Get All Locations

```
GET /locations
```

Response:
```json
[
  {
    "id": 1,
    "name": "Main Gate",
    "description": "Main entrance gate"
  }
]
```

### Visitors

#### Get Visitors for a Location and Date

```
GET /visitors?location_id=1&date=2026-07-11
```

Response:
```json
[
  {
    "id": 1,
    "first_name": "John",
    "last_name": "Doe",
    "company": "ABC Corp",
    "purpose": "Meeting",
    "phone": "555-1234",
    "sign_in_time": "2026-07-11T09:00:00Z",
    "sign_out_time": null,
    "is_checked_out": false
  }
]
```

#### Sign In a Visitor

```
POST /visitors
Content-Type: application/json

{
  "location_id": 1,
  "first_name": "John",
  "last_name": "Doe",
  "company": "ABC Corp",
  "purpose": "Meeting",
  "phone": "555-1234",
  "signed_in_by": 1
}
```

Response:
```json
{
  "id": 1,
  "location_id": 1,
  "first_name": "John",
  "last_name": "Doe",
  "company": "ABC Corp",
  "purpose": "Meeting",
  "phone": "555-1234",
  "sign_in_time": "2026-07-11T09:00:00Z",
  "is_checked_out": false
}
```

#### Sign Out a Visitor

```
PUT /visitors/:id/sign-out
Content-Type: application/json

{
  "signed_out_by": 1
}
```

Response:
```json
{
  "id": 1,
  "sign_out_time": "2026-07-11T10:30:00Z",
  "is_checked_out": true
}
```

### Reports

#### Export to Google Drive

```
POST /api/reports/export-to-drive
Content-Type: application/json

{
  "location_id": 1,
  "location_name": "Main Gate",
  "date": "2026-07-11"
}
```

Response:
```json
{
  "success": true,
  "fileId": "google-drive-file-id",
  "fileUrl": "https://drive.google.com/file/d/...",
  "fileName": "Main Gate - 2026-07-11.csv"
}
```

#### Download Daily Sign-In Sheet

```
GET /api/reports/daily?location_id=1&date=2026-07-11&format=csv
```

Parameters:
- `location_id` (required): ID of the location
- `date` (required): Date in YYYY-MM-DD format
- `format` (optional): `csv` or `pdf` (default: csv)

Returns downloadable file with columns:
- Visitor Name
- Company
- Purpose
- Phone
- Sign In Time
- Sign Out Time
- Duration
