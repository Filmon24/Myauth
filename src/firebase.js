import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyBNmR3b6em7iwC0f6IN6qqtit_kr4-2-1U",
  authDomain: "amu-login-6e75a.firebaseapp.com",
  projectId: "amu-login-6e75a",
  storageBucket: "amu-login-6e75a.firebasestorage.app",
  messagingSenderId: "149989352757",
  appId: "1:149989352757:web:bbd544c1f4748227e2187c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();