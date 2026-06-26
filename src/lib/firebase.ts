import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut,
  onAuthStateChanged,
  User
} from "firebase/auth";
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  deleteDoc,
  serverTimestamp
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC9BbAZ5cPRuRP6LVlH-o0RYKwHeZM9H5k",
  authDomain: "gen-lang-client-0544055197.firebaseapp.com",
  projectId: "gen-lang-client-0544055197",
  storageBucket: "gen-lang-client-0544055197.firebasestorage.app",
  messagingSenderId: "327316096053",
  appId: "1:327316096053:web:4525a855738d1dc0ca1d7c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export const db = getFirestore(app, "ai-studio-capiautalhohub-9ac4a39d-188d-468c-8d82-f36eeae87181");

// Authentication helper actions
export { signInWithPopup, signOut, onAuthStateChanged };
export type { User };

// Firestore collection names
export const CONVERSATIONS_COLL = "conversations";
export const MESSAGES_COLL = "messages";
