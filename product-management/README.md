# Product Management API

This is the API for managing products, categories, carts, and orders.

## Deployment

### Firebase Cloud Functions

The API has been migrated to Firebase Cloud Functions and is located in the `functions/` directory.

#### Setup

1. Install dependencies:
   ```bash
   cd functions
   npm install
   ```

2. Configure environment variables:
   - Copy `.env.example` to `.env` in the `functions/` directory
   - Update the values with your MongoDB URI, JWT secret, etc.

3. Install Firebase CLI (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```

4. Login to Firebase:
   ```bash
   firebase login
   ```

5. Initialize Firebase (if not already done):
   ```bash
   firebase init
   ```

#### Local Development

To run the functions locally using Firebase emulators:
```bash
cd functions
npm run serve
```

#### Deployment

Deploy the Cloud Functions to Firebase:
```bash
cd functions
npm run deploy
```

Or from the root directory:
```bash
firebase deploy --only functions
```

#### API Endpoints

All API endpoints will be accessible through the Firebase Functions URL:
- Base URL: `https://<region>-<project-id>.cloudfunctions.net/api`
- Products: `/api/products`
- Categories: `/api/categories`
- Cart: `/api/cart`
- Orders: `/api/orders`

### Traditional Express.js Deployment

The original Express.js application code is still available in `product-management/src/` for reference or traditional Node.js deployment.

