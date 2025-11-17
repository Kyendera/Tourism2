// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// const firebaseConfig = {
//   apiKey: "AIzaSyA-RQocUF6ubkFlu4aW6OjV4TKVz9OuC0E",
//   authDomain: "touristguideapp-7dde7.firebaseapp.com",
//   projectId: "touristguideapp-7dde7",
//   storageBucket: "touristguideapp-7dde7.firebasestorage.app",
//   messagingSenderId: "428012656565",
//   appId: "1:428012656565:web:de8db94e5fd6a2e18b2bfc",
//   measurementId: "G-N2QWRNLX7V"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// export const auth = getAuth(app);

// // Google Auth Provider
// export const googleProvider = new GoogleAuthProvider();

// export default app;
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'; // Add this import

const firebaseConfig = {
  apiKey: "AIzaSyA-RQocUF6ubkFlu4aW6OjV4TKVz9OuC0E",
  authDomain: "touristguideapp-7dde7.firebaseapp.com",
  projectId: "touristguideapp-7dde7",
  storageBucket: "touristguideapp-7dde7.firebasestorage.app",
  messagingSenderId: "428012656565",
  appId: "1:428012656565:web:de8db94e5fd6a2e18b2bfc",
  measurementId: "G-N2QWRNLX7V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app); // Add this line

// Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

export default app;