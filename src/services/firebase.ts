import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// GANTI pakai config dari Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyAtzwSk7GX1MqhTgEC2J3tq39PMvBIz5sU",
  authDomain: "final-project-mobile-app-62e2b.firebaseapp.com",
  projectId: "final-project-mobile-app-62e2b",
  storageBucket: "final-project-mobile-app-62e2b.firebasestorage.app",
  messagingSenderId: "665052584847",
  appId: "1:665052584847:web:14b7b7075d374f330789fa",
  measurementId: "G-CYQKWNXTVT"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
