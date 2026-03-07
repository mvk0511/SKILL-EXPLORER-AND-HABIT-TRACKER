import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, OAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBcNRlP6iFZ8aUl7EKtfhh64Grr6lWv3OE",
  authDomain: "login-page-2d4cf.firebaseapp.com",
  projectId: "login-page-2d4cf",
  storageBucket: "login-page-2d4cf.firebasestorage.app",
  messagingSenderId: "382330741139",
  appId: "1:382330741139:web:ac863bf65de4d5ec71c866",
  measurementId: "G-DYNSY3ZPYH"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Analytics is only available in the browser (client-side)
let analytics = null;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

const auth = getAuth(app);
const db = getFirestore(app);

// Authentication Providers (for SSO integration)
const googleProvider = new GoogleAuthProvider();
const appleProvider = new OAuthProvider('apple.com');

export { app, auth, db, googleProvider, appleProvider, analytics };
