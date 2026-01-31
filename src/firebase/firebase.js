// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { collection, getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAdbnHVXf-Wb1iWBEgh1OYTQMzt5SHHuVU",
  authDomain: "the-muse-d80cf.firebaseapp.com",
  projectId: "the-muse-d80cf",
  storageBucket: "the-muse-d80cf.firebasestorage.app",
  messagingSenderId: "766744602828",
  appId: "1:766744602828:web:3aeaeda60d8f5dc7a2ba69",
  measurementId: "G-3Q1RBBXLL5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app)

export const museCollection = collection(db, "muses")
