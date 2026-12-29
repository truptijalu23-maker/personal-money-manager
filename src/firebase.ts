import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase Android configuration supplied for this project.
// The Firebase Web app registration can later replace this with its exact Web appId.
const config = {
  apiKey: 'AIzaSyATcEym0HDWhB79iGMm2bMoB35bF8u5hNE',
  authDomain: 'personal-money-manager-2ac01.firebaseapp.com',
  projectId: 'personal-money-manager-2ac01',
  storageBucket: 'personal-money-manager-2ac01.firebasestorage.app',
  messagingSenderId: '342808261349',
};

export const firebaseConfigured = Boolean(config.apiKey && config.authDomain && config.projectId);
export const app = initializeApp(config);
export const auth = getAuth(app);
export const db = getFirestore(app);
