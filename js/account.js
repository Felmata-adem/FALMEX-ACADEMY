import { auth, db } from "./firebase.js";

import {
  onAuthStateChanged,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const el = id => document.getElementById(id);
let activeUser = null;

function message(text, type) {
  el("passwordMessage").textContent = text;
  el("passwordMessage").className = `message ${type}`;
}

async function loadAccount(user) {
  activeUser = user;
  el("email").textContent = user.email || "Not available";

  try {
    const profileSnap = await getDoc(doc(db, "users", user.uid));
    const profile = profileSnap.exists() ? profileSnap.data() : {};

    el("fullName").textContent =
      profile.fullName || user.displayName || "Not provided";
    el("university").textContent = profile.university || "Not provided";
    el("department").textContent = profile.department || "Not provided";
    el("academicYear").textContent = profile.academicYear || "Not provided";

    el("paymentStatus").textContent =
      "FREE ACCESS ACTIVE: All 7 courses, notes and exams are available to registered students. No payment or subscription is required.";

  } catch (error) {
    console.error("Account loading error:", error);

    el("fullName").textContent = user.displayName || "Not provided";
    el("university").textContent = "Not available";
    el("department").textContent = "Not available";
    el("academicYear").textContent = "Not available";

    el("paymentStatus").textContent =
      "You are signed in. All courses are free. Some profile details could not be loaded.";
  }
}

onAuthStateChanged(auth, user => {
  if (!user) {
    window.location.replace("login.html");
    return;
  }

  loadAccount(user);
});

el("changePasswordForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!activeUser || !activeUser.email) {
    message("Please sign in again.", "error");
    return;
  }

  const current = el("currentPassword").value;
  const next = el("newPassword").value;
  const confirm = el("confirmNewPassword").value;

  if (next.length < 8) {
    message("New password must contain at least 8 characters.", "error");
    return;
  }

  if (next !== confirm) {
    message("New passwords do not match.", "error");
    return;
  }

  if (current === next) {
    message("Choose a different password.", "error");
    return;
  }

  const button = el("changePasswordButton");
  button.disabled = true;
  button.textContent = "Updating...";

  try {
    const credential = EmailAuthProvider.credential(
      activeUser.email,
      current
    );

    await reauthenticateWithCredential(activeUser, credential);
    await updatePassword(activeUser, next);

    el("changePasswordForm").reset();
    message("Password changed successfully.", "success");

  } catch (error) {
    console.error("Password change error:", error);

    const errors = {
      "auth/invalid-credential": "Current password is incorrect.",
      "auth/wrong-password": "Current password is incorrect.",
      "auth/weak-password": "Choose a stronger password.",
      "auth/requires-recent-login": "Log out and log in again, then retry."
    };

    message(
      errors[error.code] || "Password change failed. Check your connection.",
      "error"
    );

  } finally {
    button.disabled = false;
    button.textContent = "Update Password";
  }
});

el("logoutButton").addEventListener("click", async () => {
  try {
    await signOut(auth);
    window.location.href = "login.html";
  } catch (error) {
    alert("Logout failed. Please try again.");
  }
});
