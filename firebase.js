
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, doc, getDoc, getDocs, addDoc, updateDoc, onSnapshot, runTransaction, serverTimestamp, query, orderBy } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDisha1YMrhXtXwCToz1UvpmTzv0siRrJA",
  authDomain: "data-bisnis.firebaseapp.com",
  projectId: "data-bisnis",
  storageBucket: "data-bisnis.firebasestorage.app",
  messagingSenderId: "1086043517734",
  appId: "1:1086043517734:web:12c27810d042de9056c7e7"
};
export const app=initializeApp(firebaseConfig), auth=getAuth(app), db=getFirestore(app);
export {onAuthStateChanged,signInWithEmailAndPassword,signOut,collection,doc,getDoc,getDocs,addDoc,updateDoc,onSnapshot,runTransaction,serverTimestamp,query,orderBy};
