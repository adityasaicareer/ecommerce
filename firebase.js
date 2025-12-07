// firebase.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBTaoppd41GaC_ZvKdx2ftW9M_8dWo0x8g",
  authDomain: "ecommerce-aab65.firebaseapp.com",
  projectId: "ecommerce-aab65",
  storageBucket: "ecommerce-aab65.firebasestorage.app",
  messagingSenderId: "485301917852",
  appId: "1:485301917852:web:17bd6aa3cac720d1f63559",
  measurementId: "G-SQ1PW9FB75",
};

// Initialize app (prevent double-init in dev / hot reload)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Export auth for client components (signup/signin)
export const auth = getAuth(app);

// Analytics: initialize only in the browser (avoid "window is not defined")
let analytics = null;

if (typeof window !== "undefined") {
  // dynamic import so the analytics code runs only on client
  import("firebase/analytics")
    .then(({ getAnalytics, isSupported }) =>
      isSupported().then((supported) => {
        if (supported) {
          analytics = getAnalytics(app);
        }
      })
    )
    .catch((err) => {
      // optional: handle analytics load failure silently
      // console.warn("Analytics not available:", err);
    });
}

export { analytics };
export default app;