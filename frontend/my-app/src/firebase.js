import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBYL4aGpZZAxF-VbKnOE5TCAyYx17jscIs",
  authDomain: "business-analytics-92d0e.firebaseapp.com",
  projectId: "business-analytics-92d0e",
  storageBucket: "business-analytics-92d0e.appspot.com", // ✅ FIXED
  messagingSenderId: "788233852498",
  appId: "1:788233852498:web:aef5b7e4472b14296f318b",
  measurementId: "G-KTQJP41DK3",
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);



