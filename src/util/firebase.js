// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB4mMsNLC9zXfqgF5iXHO3aXbYbsUJL6uc",
  authDomain: "virtual-lore-app.firebaseapp.com",
  projectId: "virtual-lore-app",
  storageBucket: "virtual-lore-app.firebasestorage.app",
  messagingSenderId: "195924225212",
  appId: "1:195924225212:web:ae65b78c0bac2e6e7774b9",
  measurementId: "G-9WLCPGPKRM",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = app.firestore();
//intlize storage
const storage = app.storage();
// const analytics = getAnalytics(app);

export { app, db, storage };
