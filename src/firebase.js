// import firebase from "firebase/compat/app";

// const firebaseConfig = {
//   apiKey: "AIzaSyAOpn5ShOFvkAk-LPOcNuSvfBy2Ndp90xQ",
//   authDomain: "challenge-efeb3.firebaseapp.com",
//   projectId: "challenge-efeb3",
//   storageBucket: "challenge-efeb3.firebasestorage.app",
//   messagingSenderId: "594473735197",
//   appId: "1:594473735197:web:8fc41696e13508069e22f4",
//   measurementId: "G-3R2L1GKTKZ"
// };

// const firebaseApp = firebase.initializeApp(firebaseConfig);

// const db = firebaseApp.firestore();
// const auth = firebase.auth();

// export { db, auth };


import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAOpn5ShOFvkAk-LPOcNuSvfBy2Ndp90xQ",
  authDomain: "challenge-efeb3.firebaseapp.com",
  projectId: "challenge-efeb3",
  storageBucket: "challenge-efeb3.appspot.com", // ✅ fixed typo
  messagingSenderId: "594473735197",
  appId: "1:594473735197:web:8fc41696e13508069e22f4",
  measurementId: "G-3R2L1GKTKZ"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
