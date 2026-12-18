import { auth, db } from "./firebase.js";
import {
  onAuthStateChanged,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
  doc, getDoc, collection, query, where, getDocs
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

    el("fullName").textContent = profile.fullName || user.displayName || "Not provided";
    el("university").textContent = profile.university || "Not provided";
    el("department").textContent = profile.department || "Not provided";
    el("academicYear").textContent = profile.academicYear || "Not provided";

    const access = await getDoc(
      doc(db, "users", user.uid, "courseAccess", "all_courses")
    );

    if (access.exists()) {
      el("paymentStatus").textContent =
        "APPROVED: Lifetime access to all 7 courses is active.";
      return;
    }

    const paymentQuery = query(
      collection(db, "payments"),
      where("uid", "==", user.uid)
    );
    const paymentSnap = await getDocs(paymentQuery);
    const requests = paymentSnap.docs.map(d => d.data());

    requests.sort((a, b) =>
      (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)
    );

    const latest = requests[0];

    el("paymentStatus").textContent = latest
      ? `Latest payment request: ${(latest.status || "unknown").toUpperCase()}. Access starts after administrator approval.`
      : "No payment request found. Submit your one-time 100 ETB payment for all 7 courses.";

  } catch (error) {
    console.error("Account loading error:", error);
    el("paymentStatus").textContent =
      "Could not load account details. Please refresh the page.";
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
      activeUser.email, current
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

    message(errors[error.code] || "Password change failed. Check your connection.", "error");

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
