// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD6CNYm45JvNUYmTvMKO9QJM_1IrIsfNn0",
  authDomain: "mykitchenapp-acc0e.firebaseapp.com",
  projectId: "mykitchenapp-acc0e",
  storageBucket: "mykitchenapp-acc0e.firebasestorage.app",
  messagingSenderId: "322591517434",
  appId: "1:322591517434:web:465b221a7e5226f5fe3743",
  measurementId: "G-0W1RT35R0F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { auth };