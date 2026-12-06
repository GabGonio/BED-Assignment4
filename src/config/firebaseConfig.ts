import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getFirestore, Firestore } from "firebase-admin/firestore";
import { getAuth, Auth } from "firebase-admin/auth";

// initialize the Firebase using application default credentials
initializeApp({
    credential: applicationDefault(),
});

// get a reference to the firestore database
const db: Firestore = getFirestore();

const auth: Auth = getAuth();

export { auth, db };
