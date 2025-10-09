# Firebase Cloud Functions - Product Management API

This directory contains the Firebase Cloud Functions implementation of the Product Management API.

## Prerequisites

- Node.js (v18 or later recommended for Firebase Functions)
- Firebase CLI: `npm install -g firebase-tools`
- A Firebase project with billing enabled (required for Cloud Functions)

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your configuration values:
   - `MONGO_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Secret key for JWT token generation

3. **Set Firebase environment variables:**
   ```bash
   firebase functions:config:set mongo.uri="your-mongodb-uri"
   firebase functions:config:set jwt.secret="your-jwt-secret"
   ```

## Local Development

Test your functions locally using the Firebase emulator:

```bash
npm run serve
```

This will start the Firebase Functions emulator. Your API will be available at:
`http://localhost:5001/<project-id>/<region>/api`

## Deployment

Deploy the Cloud Function to Firebase:

```bash
npm run deploy
```

Or use the Firebase CLI directly:

```bash
firebase deploy --only functions
```

After deployment, your API will be available at:
`https://<region>-<project-id>.cloudfunctions.net/api`

## API Endpoints

All endpoints from the original Express API are preserved:

- `GET /` - Health check
- `/api/products` - Product management routes
- `/api/categories` - Category management routes
- `/api/cart` - Shopping cart routes
- `/api/orders` - Order management routes

## Logs

View function logs:

```bash
npm run logs
```

Or with the Firebase CLI:

```bash
firebase functions:log
```

## Structure

```
functions/
├── index.js              # Firebase function entry point
├── src/
│   ├── app.js           # Express app configuration (modified for Cloud Functions)
│   ├── config/          # Configuration files (database, etc.)
│   ├── api/
│   │   ├── models/      # Mongoose models
│   │   ├── controllers/ # Route controllers
│   │   └── routes/      # API routes
│   └── middleware/      # Custom middleware
└── package.json         # Dependencies and scripts
```

## Notes

- The original `app.listen()` call has been commented out and replaced with `module.exports = app`
- The Express app is now wrapped in a Firebase HTTPS function in `index.js`
- All source files are copied from `../product-management/src/`
- The original Express API in `../product-management/` remains unchanged for local development
