import { initializeApp, getApp, getApps } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore/lite';
import { getAuth, Auth, GoogleAuthProvider } from 'firebase/auth';

// Suppress Firebase internal logs (like transient network errors)
import { setLogLevel } from 'firebase/firestore/lite';
try {
    setLogLevel('silent'); 
} catch (e) {
    // setLogLevel not available in this SDK version - ignore
}

/**
 * FIREBASE CONFIG
 * Paalala: Palitan ang mga values na ito mula sa iyong Firebase Console.
 * Kung "YOUR_API_KEY" ang nakalagay, gagana ang app sa Local Mode (LocalStorage).
 */
const firebaseConfig = { 
   apiKey: "AIzaSyATNNUypm7F2YU8npE8dwHm6tHpMq8dPrA", 
   authDomain: "csemaster-1b771.firebaseapp.com", 
   projectId: "csemaster-1b771", 
   storageBucket: "csemaster-1b771.firebasestorage.app", 
   messagingSenderId: "958271300789", 
   appId: "1:958271300789:web:6449633a08c71dbb7bcafc", 
   measurementId: "G-R7H5MPYB8L" 
};

// Initialize Firebase outside the component to prevent HMR/Re-render issues
let db: Firestore | null = null;
let auth: Auth | null = null;
let googleProvider: GoogleAuthProvider | null = null;

try {
  if (firebaseConfig.apiKey && firebaseConfig.apiKey !== "YOUR_API_KEY") {
    const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    // Use Firestore Lite for stateless REST connection (No Listen/Channel errors)
    db = getFirestore(app);
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
  }
} catch (e) {
  console.warn("Firebase init failed, falling back to local:", e);
}

export { db, auth, googleProvider };
