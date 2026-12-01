// src/firebaseConfig.js

import { initializeApp } from "firebase/app";

import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import { getStorage } from "firebase/storage";
import { getFunctions, httpsCallable } from "firebase/functions";

// -----------------------------
// Firebase Project Config
// -----------------------------

const firebaseConfig = {
  apiKey: "AIzaSyBjebW9qO8lO8qTQmMTA4z5FPUOuNhHBe8",
  authDomain: "dressonrent-e51be.firebaseapp.com",
  projectId: "dressonrent-e51be",
  storageBucket: "dressonrent-e51be.firebasestorage.app",
  messagingSenderId: "606101530729",
  appId: "1:606101530729:web:69d0edad2c83628813daf8",
  measurementId: "G-759JN35XL3",
};

// -----------------------------
// Firebase Initialization
// -----------------------------

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const storage = getStorage(
  app,
  "gs://dressonrent-e51be.firebasestorage.app"
);

const functions = getFunctions(app, "asia-south1");

// -----------------------------
// SAVE RENTAL ORDER
// -----------------------------

export const saveRentalOrder = async (orderData) => {
  try {
    const docRef = await addDoc(collection(db, "orders"), {
      ...orderData,
      orderStatus: "Awaiting Payment",
      createdAt: serverTimestamp(),
    });

    return docRef.id;
  } catch (error) {
    console.error("Error saving rental order:", error);

    throw new Error(
      "Failed to save order to the database: " + error.message
    );
  }
};

// -----------------------------
// SAVE CUSTOMER ENQUIRY
// -----------------------------

export const saveEnquiry = async (enquiryData) => {
  try {
    const docRef = await addDoc(collection(db, "enquiries"), {
      name: enquiryData.name.trim(),
      phone: enquiryData.phone.trim(),
      city: enquiryData.city,
      lookingFor: enquiryData.lookingFor,
      source: enquiryData.source || "Website Popup",
      status: "New",
      createdAt: serverTimestamp(),
    });

    return docRef.id;
  } catch (error) {
    console.error("Error saving enquiry:", error);

    throw new Error(
      "Failed to save enquiry: " + error.message
    );
  }
};

// -----------------------------
// CLOUD FUNCTION CALLS
// -----------------------------

export const checkPincodeServiceability = httpsCallable(
  functions,
  "checkPincodeServiceability"
);

export const commitProductRow = httpsCallable(
  functions,
  "commitProductRow"
);

// -----------------------------
// EXPORTS
// -----------------------------

export { app, db, storage, functions };