// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getMessaging, getToken } from "firebase/messaging";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAKOq2FR9jfZOVFgRrZE4Pvzf-ugPhD6CU",
  authDomain: "smart-reminder-system-755e6.firebaseapp.com",
  projectId: "smart-reminder-system-755e6",
  storageBucket: "smart-reminder-system-755e6.firebasestorage.app",
  messagingSenderId: "236939619067",
  appId: "1:236939619067:web:064e2f941e9d95cdd41e5e",
  measurementId: "G-H0X33CHH9B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Messaging
const messaging = getMessaging(app);

// Export
export { app, analytics, messaging, getToken };