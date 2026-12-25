import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyCmHJtrsmgwKFLjldRU_5jcBkcGEZFPtmk",
    authDomain: "ziva-pet-store.firebaseapp.com",
    projectId: "ziva-pet-store",
    storageBucket: "ziva-pet-store.firebasestorage.app",
    messagingSenderId: "890336027480",
    appId: "1:890336027480:web:5bbebc1481c2d6ba35fb2d"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);