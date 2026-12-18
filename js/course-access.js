import { auth, db } from "./firebase.js";

import { onAuthStateChanged } from
  "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

function showAccessError(message) {
  document.documentElement.classList.remove("access-pending");

  document.body.innerHTML = `
    <main style="
      max-width:650px;
      margin:70px auto;
      padding:25px;
      background:#171b35;
      color:#ffffff;
      border-radius:16px;
      font-family:Arial,sans-serif;
      text-align:center;
    ">
      <h2>Access Verification Failed</h2>
      <p>${message}</p>
      <p>Please check your internet connection and try again.</p>
      <a href="../login.html" style="color:#7ee7ff;">
        Return to Login
      </a>
    </main>
  `;
}

function waitForUser() {
  return new Promise((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(
      auth,
      user => {
        unsubscribe();
        resolve(user);
      },
      error => {
        unsubscribe();
        reject(error);
      }
    );
  });
}

async function checkCourseAccess() {
  try {
    const user = await waitForUser();

    if (!user) {
      const returnTo =
        window.location.pathname + window.location.search;

      window.location.replace(
        new URL(
          "../login.html?returnTo=" + encodeURIComponent(returnTo),
          import.meta.url
        ).href
      );
      return;
    }

    const profileRef = doc(db, "users", user.uid);
    const profileSnap = await getDoc(profileRef);

    if (!profileSnap.exists()) {
      window.location.replace(
        new URL("../payments/index.html", import.meta.url).href
      );
      return;
    }

    const profile = profileSnap.data();

    if (profile.role === "admin") {
      document.documentElement.classList.remove("access-pending");
      return;
    }

    const accessRef = doc(
      db,
      "users",
      user.uid,
      "courseAccess",
      "all_courses"
    );

    const accessSnap = await getDoc(accessRef);

    if (accessSnap.exists()) {
      document.documentElement.classList.remove("access-pending");
      return;
    }

    window.location.replace(
      new URL("../payments/index.html", import.meta.url).href
    );

  } catch (error) {
    console.error("Course access error:", error);

    showAccessError(
      "We could not verify your course access. Your course content remains locked."
    );
  }
}

checkCourseAccess();
