/* ==========================================
   Paw Med Finder
   firebase.js
   Firebase Initialization
========================================== */

/* ---------- Firebase Configuration ---------- */

 const firebaseConfig = {
    apiKey: "AIzaSyDRd3-mngk7X5urJNSKbPpTO0EbQc5LeP0",
    authDomain: "pawmedfinder.firebaseapp.com",
    projectId: "pawmedfinder",
    storageBucket: "pawmedfinder.firebasestorage.app",
    messagingSenderId: "196624715265",
    appId: "1:196624715265:web:1df140f4a37c0cb0c87a00"
  };

/* ---------- Initialize Firebase ---------- */

firebase.initializeApp(firebaseConfig);

/* ---------- Initialize Firebase Services ---------- */

const auth = firebase.auth();
const db = firebase.firestore();

/* ---------- FireStore Settings ---------- */

db.settings({
    ignoreUndefinedProperties: true
});

/* ---------- Authentication Persistence ---------- */

auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
    .catch(error => {
        console.error("Authentication persistence error:", error);
    });

/* ---------- Optional Auth State Listener ---------- */

auth.onAuthStateChanged(user => {
    if (user) {
        console.log("User signed in:", user.email);
    } else {
        console.log("No user is currently signed in.");
    }
});