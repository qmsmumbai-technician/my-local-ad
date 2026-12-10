// My Local AD - Firebase settings
// 1. Paste your Firebase web app config below (Firebase console > Project settings > Your apps).
// 2. Put the email you use to log in to the admin panel in adminEmail.
// While apiKey still starts with "PASTE", the customer app runs in DEMO mode with sample ads.

export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE.appspot.com",
  messagingSenderId: "PASTE",
  appId: "PASTE"
};

export const adminEmail = "abodedigitaltech@gmail.com";

export const isDemo = firebaseConfig.apiKey.startsWith("PASTE");
