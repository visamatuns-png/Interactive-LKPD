/*
  FIREBASE CONFIGURATION
  1. Create a Firebase project.
  2. Enable Authentication > Email/Password.
  3. Create Firestore Database and Storage.
  4. Replace YOUR_... values below.
  5. Add the teacher email address to LKPD_TEACHER_EMAILS.
*/
window.LKPD_FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

/* Leave the list empty to allow any authenticated Firebase user as teacher. */
window.LKPD_TEACHER_EMAILS = [
  "guru@sekolah.sch.id"
];

/* Used only when Firebase is not configured. Change this PIN before sharing. */
window.LKPD_LOCAL_TEACHER_PIN = "2102";

window.LKPD_SITE = {
  name: "LKPD Learning Hub",
  subtitle: "Satu tempat untuk melihat, memilih, dan mengerjakan LKPD interaktif yang sudah dipublikasikan oleh guru."
};
