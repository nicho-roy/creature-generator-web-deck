
// Import the functions you need from the SDKs you need
import {initializeApp} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";
import {getAnalytics} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-analytics.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDKhOZd4QsiJaiEP1xECy9lMtE3tJgh3MQ",
authDomain: "creature-generator-25344.firebaseapp.com",
projectId: "creature-generator-25344",
storageBucket: "creature-generator-25344.firebasestorage.app",
messagingSenderId: "325225948071",
appId: "1:325225948071:web:edd0fd264b5bb9b9cb0c82",
measurementId: "G-9ZD4ERV9HJ"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
// const db = getFirestore(app);
console.log("index.app1", app)
// console.log("index.app1", db)

