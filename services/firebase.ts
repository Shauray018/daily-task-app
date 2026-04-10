import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "YOUR_AUTH_DOMAIN",
//   projectId: "YOUR_PROJECT_ID",
//   storageBucket: "YOUR_STORAGE_BUCKET",
//   messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
//   appId: "YOUR_APP_ID"
// };
const firebaseConfig = {
  apiKey: "AIzaSyAROwbnB83AHc_iEOx7l2ujV7UmGCSZXu0",
  authDomain: "task-app-42bc4.firebaseapp.com",
  projectId: "task-app-42bc4",
  storageBucket: "task-app-42bc4.firebasestorage.app",
  messagingSenderId: "180132282935",
  appId: "1:180132282935:web:76916343f8ec2d5c4ef5b2",
  measurementId: "G-NTJMYM4KQF"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);


// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// const firebaseConfig = {
//   apiKey: "AIzaSyAROwbnB83AHc_iEOx7l2ujV7UmGCSZXu0",
//   authDomain: "task-app-42bc4.firebaseapp.com",
//   projectId: "task-app-42bc4",
//   storageBucket: "task-app-42bc4.firebasestorage.app",
//   messagingSenderId: "180132282935",
//   appId: "1:180132282935:web:76916343f8ec2d5c4ef5b2",
//   measurementId: "G-NTJMYM4KQF"
// };

// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);