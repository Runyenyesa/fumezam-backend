# Fumezam Backend

Backend API for the Fumezam MVP.

## Features
- Health check route
- Perfume library route
- Scan history route
- Mock perfume matching endpoint
- Clean starter structure for later ML and sensor integration

## Run locally
```bash
npm install
npm run dev
```

Server runs on:
```bash
http://localhost:4000
```

## Main endpoints
- `GET /api/health`
- `GET /api/perfumes`
- `GET /api/scans`
- `POST /api/scans/match`

## Example match request
```json
{
  "sampleName": "Store Sample A",
  "fingerprint": [44, 61, 75, 53, 82, 67, 49, 71, 88, 58, 77, 64]
}
```
