# Expense Tracker + Firebase

A React and Vite expense dashboard backed by Firebase Authentication and Cloud Firestore. It includes expense management, filtering, analytics, and dark mode.

## Setup

1. Install dependencies with `npm install`.
2. In the Firebase console, create or select a project and register a web app.
3. Enable **Authentication → Email/Password** and create a **Cloud Firestore** database.
4. Copy `.env.example` to `.env.local` and add the Firebase web app configuration from Project settings → General → Your apps.
5. Publish the rules in `firestore.rules` from the Firestore Rules tab. Each user can access only their own `users/{userId}/expenses` documents.
6. Start the app with `npm run dev`.

Firebase Analytics initializes when supported by the browser. It is optional and does not block the app.

## Available scripts

- `npm run dev` — start the local development server
- `npm run lint` — check source files with ESLint
- `npm run build` — create a production build
- `npm run preview` — preview the production build

## Firebase configuration

The app reads `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`, and optional `VITE_FIREBASE_MEASUREMENT_ID` from `.env.local`.
