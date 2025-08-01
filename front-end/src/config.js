import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAN2JoBfrxOCKrPTyGHrhsAoo2FvkjewLU",
  authDomain: "learnbasic-25c13.firebaseapp.com",
  projectId: "learnbasic-25c13",
  storageBucket: "learnbasic-25c13.firebasestorage.app",
  messagingSenderId: "798317349312",
  appId: "1:798317349312:web:a136cc8ccf2b743864a025",
  measurementId: "G-G1NHW6GHPB",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;
