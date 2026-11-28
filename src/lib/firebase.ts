// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore, doc, getDoc, setDoc, onSnapshot, deleteDoc, collection, getDocs, query, where } from "firebase/firestore";
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBvO2MzMrONb07zcI0J77JDbxyhL0yylwQ",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "stylux-arena-e55b7.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "stylux-arena-e55b7",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "stylux-arena-e55b7.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "161610694753",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:161610694753:web:6db5c4cdf2e9e1fdf12a20",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-DB2E0EXMQF"
};

// Initialize Firebase
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Firestore, Storage & Auth
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Initialize Analytics conditionally to ensure browser & environment compatibility
export let analytics: ReturnType<typeof getAnalytics> | null = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch((err) => {
    console.debug("Firebase Analytics initialization skipped:", err);
  });
}

export {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  onAuthStateChanged,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  deleteDoc,
  collection,
  getDocs,
  query,
  where,
  storageRef,
  uploadBytes,
  getDownloadURL,
};
export type { FirebaseUser };

export default app;
