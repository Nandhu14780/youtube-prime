// services/auth.js
import { auth, db } from "./firebaseConfig";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { collection, doc, setDoc, getDoc } from "firebase/firestore";
import nodemailer from "nodemailer";

// Signup function
export const signupUser = async (email, password, city) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Save user info to Firestore
  await setDoc(doc(db, "users", user.uid), {
    email,
    city,
    createdAt: new Date(),
  });

  return user;
};

// Login function
export const loginUser = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

// Send OTP via Email using nodemailer
export const sendEmailOTP = async (email, otpCode) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "YOUR_EMAIL@gmail.com", // replace with your email
      pass: "YOUR_APP_PASSWORD",    // replace with your app password
    },
  });

  await transporter.sendMail({
    from: "YOUR_EMAIL@gmail.com",
    to: email,
    subject: "Your OTP Code",
    text: `Your OTP code is: ${otpCode}`,
  });
};