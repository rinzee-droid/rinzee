import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-storage.js";
const firebaseConfig = {
  apiKey: "AIzaSyBRTV4M9XSZwKgF6uIsnku7BsLYqk0aP2A",
  authDomain: "rinzee-web.firebaseapp.com",
  projectId: "rinzee-web",
  storageBucket: "rinzee-web.firebasestorage.app",
  messagingSenderId: "393618745379",
  appId: "1:393618745379:web:b54aa142b261b39b4c2996",
  measurementId: "G-7BLV7LGSGR"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);