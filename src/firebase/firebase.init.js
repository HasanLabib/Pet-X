// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD-G4IDzljGv939G5MIgrA_JSaxK5W_4tM",
  authDomain: "warmpaws-assignment-9.firebaseapp.com",
  projectId: "warmpaws-assignment-9",
  storageBucket: "warmpaws-assignment-9.firebasestorage.app",
  messagingSenderId: "304592060213",
  appId: "1:304592060213:web:afcd1e52823c7a56e8d67c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
