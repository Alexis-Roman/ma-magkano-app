import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCuLk5e1KkuaBj-MxhnYu1V99x75BfQhrc",
  authDomain: "roman-s-store.firebaseapp.com",
  projectId: "roman-s-store",
  storageBucket: "roman-s-store.firebasestorage.app",
  messagingSenderId: "1052900947243",
  appId: "1:1052900947243:web:6ccfab941614d2fa45c16e",
  measurementId: "G-WFXE3L4ZCR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

//Export firestore database
export const db = getFirestore(app);