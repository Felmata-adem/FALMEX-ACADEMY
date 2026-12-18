import { auth, db } from "../js/firebase.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
  addDoc,
  collection,
  serverTimestamp,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const paymentForm = document.getElementById("paymentForm");
const transactionInput = document.getElementById("transactionId");
const paymentMethod = document.getElementById("paymentMethod");
const submitButton = document.getElementById("submitPayment");
const paymentMessage = document.getElementById("paymentMessage");

let currentUser = null;
let accountVerified = false;

function showMessage(message, type) {
  paymentMessage.textContent = message;
  paymentMessage.className = type;
}

function setPaymentEnabled(enabled) {
  submitButton.disabled = !enabled;
}

setPaymentEnabled(false);

onAuthStateChanged(auth, async (user) => {
  currentUser = null;
  accountVerified = false;
  setPaymentEnabled(false);

  if (!user) {
    showMessage("Please log in to continue.", "error");

    setTimeout(() => {
      window.location.replace("../login.html");
    }, 1500);

    return;
  }

  try {
    const profileRef = doc(db, "users", user.uid);
    const profileSnap = await getDoc(profileRef);

    if (!profileSnap.exists()) {
      showMessage("Your account profile was not found.", "error");
      return;
    }

    const profile = profileSnap.data();

    if (profile.role === "admin") {
      window.location.replace("../admin/index.html");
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
      showMessage("Your seven courses are already unlocked.", "success");

      setTimeout(() => {
        window.location.replace("../courses/index.html");
      }, 1500);

      return;
    }

    currentUser = user;
    accountVerified = true;
    setPaymentEnabled(true);

  } catch (error) {
    console.error("Account verification error:", error);
    showMessage("Unable to verify your account. Please try again.", "error");
  }
});

paymentForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!currentUser || !accountVerified) {
    showMessage("Your account has not been verified.", "error");
    return;
  }

  const transactionId = transactionInput.value.trim();
  const method = paymentMethod.value;

  if (transactionId.length < 4) {
    showMessage("Enter a valid transaction reference.", "error");
    return;
  }

  setPaymentEnabled(false);
  submitButton.textContent = "Submitting...";

  try {
    const paymentRef = collection(db, "payments");

    await addDoc(paymentRef, {
      uid: currentUser.uid,
      email: currentUser.email || "",
      fullName: "",
      transactionId: transactionId,
      paymentMethod: method,
      amount: 100,
      status: "pending",
      package: "all_courses",
      createdAt: serverTimestamp()
    });

    showMessage(
      "Payment submitted successfully. Your request is PENDING administrator verification.",
      "success"
    );

    paymentForm.reset();

  } catch (error) {
    console.error("Payment submission error:", error);

    showMessage(
      "Payment submission failed. Please try again.",
      "error"
    );

  } finally {
    submitButton.textContent = "Submit Payment for Verification";

    if (currentUser && accountVerified) {
      setPaymentEnabled(true);
    }
  }
});
