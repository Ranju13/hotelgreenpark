import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDrVume4dTKuKm23NwYnX9FrSkhWoLSp-k",
  authDomain: "hotelgreenpark.firebaseapp.com",
  projectId: "hotelgreenpark",
  storageBucket: "hotelgreenpark.firebasestorage.app",
  messagingSenderId: "387073722239",
  appId: "1:387073722239:web:2711850a9dd81c507ebc4a",
  measurementId: "G-MC0VBG80P7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
