import { auth, db } from "./firebase.js";

import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const loginForm = document.getElementById("loginForm");
const forgotPassword = document.getElementById("forgotPassword");

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const button = loginForm.querySelector('button[type="submit"]');

  button.disabled = true;
  button.textContent = "Signing in...";

  try {
    const credential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = credential.user;

    const profileSnap = await getDoc(
      doc(db, "users", user.uid)
    );

    if (!profileSnap.exists()) {
      throw new Error("Account profile not found.");
    }

    const profile = profileSnap.data();

    if (profile.role === "admin") {
      window.location.replace("admin/index.html");
      return;
    }

    const accessSnap = await getDoc(
      doc(db, "users", user.uid, "courseAccess", "all_courses")
    );

    if (accessSnap.exists()) {
      window.location.replace("courses/index.html");
      return;
    }

    window.location.replace("payments/index.html");

  } catch (error) {
    console.error("Login error:", error);

    const messages = {
      "auth/invalid-credential": "Incorrect email or password.",
      "auth/user-not-found": "No account found with this email.",
      "auth/wrong-password": "Incorrect password.",
      "auth/invalid-email": "Please enter a valid email address.",
      "auth/too-many-requests": "Too many attempts. Please try again later."
    };

    alert(messages[error.code] || error.message || "Login failed.");

    button.disabled = false;
    button.textContent = "Login to Your Account →";
  }
});

forgotPassword.addEventListener("click", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();

  if (!email) {
    alert("Please enter your email address first.");
    document.getElementById("email").focus();
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);
    alert("Password reset email sent. Check your inbox and spam folder.");

  } catch (error) {
    console.error("Password reset error:", error);

    const messages = {
      "auth/invalid-email": "Please enter a valid email address.",
      "auth/user-not-found": "No account found with this email.",
      "auth/too-many-requests": "Too many requests. Please try again later.",
      "auth/network-request-failed": "Check your internet connection."
    };

    alert(messages[error.code] || "Could not send password reset email.");
  }
});
