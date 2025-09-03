// seed.js
// Utility script to insert starter player data into Firestore
// Run: node seed.js

import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import dotenv from "dotenv";

// Load environment variables from .env
dotenv.config();

// Firebase config comes from .env (same variables you already use in vite.config.js)
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
};

// Init Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Example dataset — matches your schema in Squad/Pitch
const players = [
  { name: "Ruhbaaaaaaaaaaaaaaaan", position: "RB ", team: "Varchester Livarpool", price: 1.5 },
  { name: "Mohamed Salah", position: "MID", team: "Liverpool", price: 12.0 },
  { name: "Bukayo Saka", position: "MID", team: "Arsenal", price: 9.0 },
  { name: "Kieran Trippier", position: "DEF", team: "Newcastle", price: 6.5 },
  { name: "Nick Pope", position: "GK", team: "Newcastle", price: 5.5 },
];

async function seed() {
  try {
    for (const player of players) {
      const docRef = await addDoc(collection(db, "players"), player);
      console.log(`✅ Added ${player.name} (id: ${docRef.id})`);
    }
    console.log("🔥 Seeding completed");
  } catch (err) {
    console.error("❌ Error seeding:", err);
  }
}

seed();
