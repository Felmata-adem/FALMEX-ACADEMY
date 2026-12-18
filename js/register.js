import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  updateProfile
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const form = document.getElementById("registerForm");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const university = document.getElementById("university").value.trim();
  const department = document.getElementById("department").value;
  const academicYear = document.getElementById("academicYear").value;

  const button = form.querySelector('button[type="submit"]');

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  if (password.length < 8) {
    alert("Password must contain at least 8 characters.");
    return;
  }

  if (!academicYear) {
    alert("Please select your academic year.");
    return;
  }

  button.disabled = true;
  button.textContent = "Creating account...";

  try {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = credential.user;

    await updateProfile(user, {
      displayName: fullName
    });

    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      fullName: fullName,
      email: email,
      university: university,
      department: department,
      academicYear: academicYear,
      role: "student",
      createdAt: serverTimestamp()
    });

    alert("Account created successfully! Welcome to FALMEX ACADEMY.");

    window.location.href = "payments/index.html";

  } catch (error) {
    console.error("Registration error:", error);

    const messages = {
      "auth/email-already-in-use": "This email is already registered.",
      "auth/invalid-email": "Please enter a valid email address.",
      "auth/weak-password": "Please choose a stronger password.",
      "auth/network-request-failed": "Network error. Check your internet connection.",
      "permission-denied": "Account created, but profile saving was blocked. Contact the administrator."
    };

    alert(messages[error.code] || error.message || "Registration failed.");

    button.disabled = false;
    button.textContent = "Create My Account →";
  }
});
