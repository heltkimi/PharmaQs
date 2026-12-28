// PharmaDojo Firebase Configuration
// Standard public Firebase Web App identifiers (all access enforced by Firestore Security Rules).
window.PHARMADOJO_FIREBASE_CONFIG = {
  apiKey: "AIzaSyC1g7UYJUSQNPaR6MeTWlFAVK8OCcM_7WA",
  authDomain: "pharmadojo-bue-hub.firebaseapp.com",
  projectId: "pharmadojo-bue-hub",
  storageBucket: "pharmadojo-bue-hub.firebasestorage.app",
  messagingSenderId: "1032756478527",
  appId: "1:1032756478527:web:d582d3e9ebf4275ebc6e8a",
  measurementId: "G-8C2E6LG3N8"
};

// Strictly authorized Admin email for /admin.html (enforced in Firestore Security Rules)
window.PHARMADOJO_ADMIN_EMAIL = "heltkimi@gmail.com";

// Secure origin-locked Cloudflare Worker proxy for Gemini AI Tutor (API key stored encrypted on Cloudflare)
window.PHARMADOJO_GEMINI_PROXY_URL = "https://pharmadojo-gemini.heltkimi.workers.dev";
