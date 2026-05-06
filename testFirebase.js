import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDrVume4dTKuKm23NwYnX9FrSkhWoLSp-k",
  authDomain: "hotelgreenpark.firebaseapp.com",
  projectId: "hotelgreenpark",
  storageBucket: "hotelgreenpark.firebasestorage.app",
  messagingSenderId: "387073722239",
  appId: "1:387073722239:web:2711850a9dd81c507ebc4a",
  measurementId: "G-MC0VBG80P7"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function testConnection() {
  console.log("Connecting to Firebase...");
  try {
    const snapshot = await getDocs(collection(db, 'menuItems'));
    if (snapshot.empty) {
      console.log("SUCCESS: Connected to Firebase, but the 'menuItems' collection is empty!");
    } else {
      console.log(`SUCCESS: Found ${snapshot.size} items in the database!`);
      snapshot.forEach(doc => {
        console.log(doc.id, " => ", doc.data());
      });
    }
  } catch (error) {
    console.error("ERROR: Failed to read from Firebase. Reason:", error.message);
    if (error.code === 'permission-denied') {
      console.error("-> This means your Firestore Rules are set to deny reads/writes!");
    }
  }
}

testConnection();
