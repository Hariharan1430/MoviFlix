// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_KEY,
  authDomain: "mymovies-b1a64.firebaseapp.com",
  projectId: "mymovies-b1a64",
  storageBucket: "mymovies-b1a64.firebasestorage.app",
  messagingSenderId: "25798772693",
  appId: "1:25798772693:web:405ede80628c52566a1f5c",
  measurementId: "G-FYHXEJQRGH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();

