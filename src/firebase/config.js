// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBHE_30k1Zpc3m8TrVDn6liqUNrlvkZPhU",
  authDomain: "oniric-moda.firebaseapp.com",
  projectId: "oniric-moda",
  storageBucket: "oniric-moda.firebasestorage.app",
  messagingSenderId: "696216305142",
  appId: "1:696216305142:web:df356210458660150ddbd7",
  measurementId: "G-1KQHFDKJH2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


// Login 
const auth = getAuth(app);
export { db, auth };