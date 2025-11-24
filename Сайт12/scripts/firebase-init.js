// Shared Firebase initialization module for all pages
// This file centralizes Firebase imports and exposes helpers on window

import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut, setPersistence, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, where, Timestamp, doc, getDoc, onSnapshot, updateDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB2U-GKHn1buk-A9BkQ-VRqakEfQnEXz54",
  authDomain: "mountain-guide-app-46a8d.firebaseapp.com",
  projectId: "mountain-guide-app-46a8d",
  storageBucket: "mountain-guide-app-46a8d.firebasestorage.app",
  messagingSenderId: "875244645856",
  appId: "1:875244645856:web:5e568637fbe43043c30f85",
  measurementId: "G-EQKC0QVYDD"
};

try {
  // If an app already exists, use it (idempotent). Otherwise initialize a new one.
  let app;
  if (getApps && getApps().length > 0) {
    try {
      app = getApp();
      console.log('ℹ️ Firebase app already exists — using existing app');
    } catch(e) {
      app = initializeApp(firebaseConfig);
      console.log('ℹ️ Firebase app retrieved failed, initialized new app');
    }
  } else {
    app = initializeApp(firebaseConfig);
    console.log('✅ Firebase App инициализирован (новый)');
  }

  const auth = getAuth(app);
  const db = getFirestore(app);
  const storage = getStorage(app);
  let analytics = null;
  try { analytics = getAnalytics(app); } catch(e) { /* analytics may fail in some environments */ }

  // Expose commonly used functions and objects on window for older script usage
  window.firebaseApp = app;
  window.firebaseAuth = auth;
  window.firebaseDb = db;
  window.firebaseStorage = storage;
  window.firebaseAnalytics = analytics;

  // Auth functions
  window.createUserWithEmailAndPassword = createUserWithEmailAndPassword;
  window.signInWithEmailAndPassword = signInWithEmailAndPassword;
  window.onAuthStateChanged = onAuthStateChanged;
  window.signOut = signOut;
  window.setPersistence = setPersistence;
  window.browserSessionPersistence = browserSessionPersistence;

  // Firestore functions
  window.addDoc = addDoc;
  window.collection = collection;
  window.getDocs = getDocs;
  window.query = query;
  window.orderBy = orderBy;
  window.where = where;
  window.doc = doc;
  window.getDoc = getDoc;
  window.onSnapshot = onSnapshot;
  window.updateDoc = updateDoc;
  window.setDoc = setDoc;
  window.Timestamp = Timestamp;

  // Storage functions
  window.ref = ref;
  window.uploadBytes = uploadBytes;
  window.getDownloadURL = getDownloadURL;

  window.firebaseReady = true;
  window.dispatchEvent(new Event('firebaseReady'));
  console.log('✅ Shared Firebase initialized');
} catch (err) {
  console.error('❌ Firebase shared init error:', err);
  window.firebaseReady = false;
  window.firebaseError = err;
}
