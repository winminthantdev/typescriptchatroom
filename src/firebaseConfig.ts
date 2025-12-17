import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDCBuuQJ1uexPP7Y-FNRF3wM4COMlC-j04",
  authDomain: "typescriptchatroom-e15f6.firebaseapp.com",
  projectId: "typescriptchatroom-e15f6",
  storageBucket: "typescriptchatroom-e15f6.firebasestorage.app",
  messagingSenderId: "736762620370",
  appId: "1:736762620370:web:40de7408a8a850b8f1800b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);  
export const auth = getAuth(app); 
export const provider = new GoogleAuthProvider()

