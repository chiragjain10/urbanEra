// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyBv2eV_bsJvU3o8x5PnuhjY4ket7ezJj-U",
  authDomain: "urban-75dfa.firebaseapp.com",
  projectId: "urban-75dfa",
  storageBucket: "urban-75dfa.appspot.com",
  messagingSenderId: "167355744017",
  appId: "1:167355744017:web:f2710433d3d81ac3fd56b0",
  measurementId: "G-9FYRNW48QH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage, analytics , firebaseConfig };