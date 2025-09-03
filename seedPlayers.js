// seedPlayers.js
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

// ✅ Use your own Firebase config from firebaseConfig.js
const firebaseConfig = {

  apiKey: "AIzaSyDD0H2511Yu7W7u01T8qILKrr0YqNasH4c",

  authDomain: "fantasy-football-6fe13.firebaseapp.com",

  projectId: "fantasy-football-6fe13",

  storageBucket: "fantasy-football-6fe13.firebasestorage.app",

  messagingSenderId: "301698707421",

  appId: "1:301698707421:web:f1355af304d005086dd034"

};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 🔹 15 Players with their teams & GK info
const players = [
  { name: "Erling Haaland", team: "Manchester City", value: 6, isGK: false },
  { name: "Mohamed Salah", team: "Liverpool", value: 6, isGK: false },
  { name: "Savinho", team: "Girona", value: 6, isGK: false },
  { name: "James Maddison", team: "Tottenham Hotspur", value: 6, isGK: false },
  { name: "Mohammed Kudus", team: "West Ham United", value: 6, isGK: false },
  { name: "Richarlison", team: "Tottenham Hotspur", value: 6, isGK: false },
  { name: "Pape Matar Sarr", team: "Tottenham Hotspur", value: 6, isGK: false },
  { name: "Yves Bissouma", team: "Tottenham Hotspur", value: 6, isGK: false },
  { name: "Pedro Porro", team: "Tottenham Hotspur", value: 6, isGK: false },
  { name: "Djed Spence", team: "Tottenham Hotspur", value: 6, isGK: false },
  { name: "Micky van de Ven", team: "Tottenham Hotspur", value: 6, isGK: false },
  { name: "Cristian Romero", team: "Tottenham Hotspur", value: 6, isGK: false },
  { name: "Kyle Walker", team: "Manchester City", value: 6, isGK: false },
  { name: "Andre Onana", team: "Manchester United", value: 6, isGK: true },
  { name: "Robert Sanchez", team: "Chelsea", value: 6, isGK: true }
];

async function seedPlayers() {
  try {
    for (let player of players) {
      await addDoc(collection(db, "players"), player);
      console.log(`✅ Added: ${player.name}`);
    }
    console.log("🎉 All players have been added to Firestore!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error adding players:", error);
    process.exit(1);
  }
}

seedPlayers();
