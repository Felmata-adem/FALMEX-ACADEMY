import { auth } from "./firebase.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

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

      const loginUrl = new URL("../login.html", import.meta.url);
      loginUrl.searchParams.set("returnTo", returnTo);

      window.location.replace(loginUrl.href);
      return;
    }

    // Every authenticated user has free access.
    document.documentElement.classList.remove("access-pending");

  } catch (error) {
    console.error("Authentication check error:", error);

    document.documentElement.classList.remove("access-pending");

    document.body.innerHTML = `
      <main style="max-width:650px;margin:70px auto;padding:25px;
        background:#171b35;color:white;border-radius:16px;
        font-family:Arial,sans-serif;text-align:center;">
        <h2>Sign-in Verification Failed</h2>
        <p>We could not verify your account. Check your internet connection.</p>
        <a href="../login.html" style="color:#7ee7ff;">Return to Login</a>
      </main>
    `;
  }
}

checkCourseAccess();
