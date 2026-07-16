# Firebase Setup

## 1. Create a Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a project (e.g. `234-farmers-market`)
3. Add a **Web app** — copy the config values

## 2. Enable services

### Authentication
- Firebase Console → **Authentication** → Sign-in method
- Enable **Email/Password**

### Firestore
- Firebase Console → **Firestore Database** → Create database
- Start in **production mode**
- Deploy security rules from this repo:

```bash
firebase deploy --only firestore:rules
```

Or paste the contents of [`firestore.rules`](../firestore.rules) in the Firestore Rules tab.

## 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in your Firebase web app config:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

Restart the dev server after changing `.env`.

## 4. Seed products

Import [`firebase/seed-products.json`](./seed-products.json) into Firestore:

1. Firebase Console → Firestore → **Start collection**
2. Collection ID: `products`
3. For each item in the JSON file, add a document with **Document ID** = the `id` field (e.g. `smoked-catfish`)
4. Add the remaining fields as document fields (name, category, price, weightKg, weightLabel, description, image, color)

Alternatively, use the Firebase CLI:

```bash
npm install -g firebase-tools
firebase login
firebase init firestore   # select your project
firebase deploy --only firestore:rules
```

## 5. Firestore indexes

When you first visit **My Orders**, Firebase may ask you to create a composite index:

- Collection: `orders`
- Fields: `userId` (Ascending), `createdAt` (Descending)

Click the link in the browser console error to auto-create it.

## Collections

| Collection | Purpose |
|---|---|
| `products` | Product catalog (public read) |
| `orders` | Customer orders (user-scoped) |
| `users` | User profiles on signup |

## Without Firebase

The app falls back to local mock data if `.env` is not configured. Orders and auth are disabled until Firebase is connected.
