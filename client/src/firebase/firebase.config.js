import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_apiKey,
  authDomain: import.meta.env.VITE_authDomain,
  projectId: import.meta.env.VITE_projectId,
  storageBucket: import.meta.env.VITE_storageBucket,
  messagingSenderId: import.meta.env.VITE_messagingSenderId,
  appId: import.meta.env.VITE_appId,
};

export const app = initializeApp(firebaseConfig);

// Import the functions you need from the SDKs you need

// import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyA5036WUmIfpRf38Nh2fLspHZBOTWYcVxI",
//   authDomain: "stay-visit-home-tmp.firebaseapp.com",
//   projectId: "stay-visit-home-tmp",
//   storageBucket: "stay-visit-home-tmp.firebasestorage.app",
//   messagingSenderId: "99006547278",
//   appId: "1:99006547278:web:a99490b7a7335702e1ca1f",
// };

// Initialize Firebase
// export const app = initializeApp(firebaseConfig);
