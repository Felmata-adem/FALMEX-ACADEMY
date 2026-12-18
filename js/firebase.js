
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyD8Gz7iQfH2tv2eOqARGA7wkWPeMjBuTfE",
  authDomain: "falmex-academy.firebaseapp.com",
  projectId: "falmex-academy",
  storageBucket: "falmex-academy.firebasestorage.app",
  messagingSenderId: "871865940553",
  appId: "1:871865940553:web:5d2fabff3960e16da7dd98",
  measurementId: "G-VJPM0PHDE1"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
