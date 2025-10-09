# Product Management API

This is the API for managing products, categories, carts, and orders.

## Deployment

### Firebase Cloud Functions Deployment

The API has been migrated to Firebase Cloud Functions for serverless deployment. The Cloud Function code is located in the `../functions/` directory.

#### Prerequisites
- Firebase CLI installed: `npm install -g firebase-tools`
- Firebase project configured
- Firebase login: `firebase login`

#### Setup
1. Navigate to the functions directory:
   ```bash
   cd ../functions
   ```

2. Configure environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your actual configuration values
   ```

3. Set Firebase environment variables:
   ```bash
   firebase functions:config:set mongo.uri="your-mongodb-uri"
   firebase functions:config:set jwt.secret="your-jwt-secret"
   ```

#### Deploy
Deploy the Cloud Function to Firebase:
```bash
firebase deploy --only functions
```

The API will be available at: `https://<region>-<project-id>.cloudfunctions.net/api`

#### Local Development
You can still run the original Express server locally:
```bash
cd ../product-management
npm install
npm start
```

Or test the Cloud Function locally using the Firebase emulator:
```bash
cd ../functions
firebase emulators:start --only functions
```
