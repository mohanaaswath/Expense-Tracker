import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const requiredConfig = [
  "apiKey",
  "authDomain",
  "projectId",
  "appId",
];

const missingConfig = requiredConfig.filter((key) => !firebaseConfig[key]);

if (missingConfig.length > 0) {
  throw new Error(
    `Missing Firebase configuration: ${missingConfig.join(", ")}. Add the VITE_FIREBASE_* values to your .env.local file.`,
  );
}

export const firebaseApp = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);

// Keep Firestore's local documents and queued writes in IndexedDB so a refresh
// doesn't discard a transaction while the server is still acknowledging it.
let firestore;
try {
  firestore = initializeFirestore(firebaseApp, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager(),
    }),
  });
} catch (cacheError) {
  console.warn(
    "Persistent Firestore storage is unavailable; using the in-memory cache.",
    cacheError,
  );
  firestore = getFirestore(firebaseApp);
}
export const db = firestore;

// Analytics is optional and is unavailable in some browsers and local contexts.
export const analyticsReady = import("firebase/analytics")
  .then(async ({ getAnalytics, isSupported }) =>
    (await isSupported()) ? getAnalytics(firebaseApp) : null,
  )
  .catch(() => null);
