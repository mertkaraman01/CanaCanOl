// Import the functions you need from the SDKs you need
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
//import { initializeAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB17r43ucfPVr065NvSbbwkVJemOl6KuSM",
  authDomain: "canacanol-ea70a.firebaseapp.com",
  projectId: "canacanol-ea70a",
  storageBucket: "canacanol-ea70a.firebasestorage.app",
  messagingSenderId: "322596565575",
  appId: "1:322596565575:web:8e6d51bcd9b67a0d0d3762"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
//export const auth = initializeAuth(app);
export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
});
export const db = getFirestore(app);