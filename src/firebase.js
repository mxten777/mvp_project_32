// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC9VdUE4sbftR86ct511lDOLCPYVhKy9I4",
  authDomain: "mvp-project-32.firebaseapp.com",
  projectId: "mvp-project-32",
  storageBucket: "mvp-project-32.firebasestorage.app",
  messagingSenderId: "765936732035",
  appId: "1:765936732035:web:d880868c496ee80c0f98b6"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
