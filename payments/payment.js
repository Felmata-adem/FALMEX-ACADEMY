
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

// ======================================
// FALMEX ACADEMY PAYMENT ACCOUNTS
// ======================================

const accounts = {
  cbe: {
    name: "Commercial Bank of Ethiopia",
    number: "1000723833926",
    owner: "FELMAT-ADEM-AHMED"
  },

  telebirr: {
    name: "Telebirr",
    number: "0986993877",
    owner: "FELMETA"
  },

  ebirr: {
    name: "E-Birr",
    number: "098693877",
    owner: "FELMAT-ADEM"
  },

  coop: {
    name: "Cooperative Bank of Oromia",
    number: "1051900054995",
    owner: "FELMAT-ADEM-AHMED"
  }
};

// ======================================
// HTML ELEMENTS
// ======================================

const paymentMethod = document.getElementById("paymentMethod");
const accountDetails = document.getElementById("accountDetails");
const paymentForm = document.getElementById("paymentForm");
const transactionInput = document.getElementById("transactionId");
const submitButton = document.getElementById("submitPayment");
const paymentMessage = document.getElementById("paymentMessage");

let currentUser = null;
let accountVerified = false;

// ======================================
// MESSAGE FUNCTION
// ======================================

function showMessage(message, type = "info") {
  if (!paymentMessage) return;

  paymentMessage.textContent = message;
  paymentMessage.className = `message ${type}`;
}

// ======================================
// PAYMENT BUTTON CONTROL
// ======================================

function setPaymentEnabled(enabled) {
  if (submitButton) {
    submitButton.disabled = !enabled;
  }
}

// ======================================
// DISPLAY BANK ACCOUNT DETAILS
// ======================================

function updateAccountDetails() {
  if (!paymentMethod || !accountDetails) return;

  const account = accounts[paymentMethod.value];

  if (!account) {
    accountDetails.textContent = "Select a payment method.";
    return;
  }

  accountDetails.innerHTML = `
    <h3>${account.name}</h3>
    <p><strong>Account Number:</strong> ${account.number}</p>
    <p><strong>Account Owner:</strong> ${account.owner}</p>
    <p><strong>Amount:</strong> 100 ETB</p>
  `;
}

if (paymentMethod) {
  paymentMethod.addEventListener("change", updateAccountDetails);
  updateAccountDetails();
}

// ======================================
// CHECK AUTHENTICATION AND ACCESS
// ======================================

setPaymentEnabled(false);

onAuthStateChanged(auth, async (user) => {
  currentUser = null;
  accountVerified = false;
  setPaymentEnabled(false);

  if (!user) {
    window.location.href = "../login.html";
    return;
  }

  try {
    const userRef = doc(db, "users", user.uid);
    const userSnapshot = await getDoc(userRef);

    if (!userSnapshot.exists()) {
      showMessage("User profile not found. Please contact support.", "error");
      return;
    }

    const userData = userSnapshot.data();

    if (userData.role === "admin") {
      window.location.href = "../admin/index.html";
      return;
    }

    const accessRef = doc(
      db,
      "users",
      user.uid,
      "courseAccess",
      "all_courses"
    );

    const accessSnapshot = await getDoc(accessRef);

    if (accessSnapshot.exists()) {
      showMessage(
        "Your access to all seven courses is already active.",
        "success"
      );

      window.location.href = "../courses/index.html";
      return;
    }

    currentUser = user;
    accountVerified = true;

    setPaymentEnabled(true);

  } catch (error) {
    console.error("Account verification error:", error);

    showMessage(
      "Could not verify your account. Please try again.",
      "error"
    );
  }
});

// ======================================
// SUBMIT PAYMENT REQUEST
// ======================================

if (paymentForm) {
  paymentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!currentUser || !accountVerified) {
      showMessage("Please wait for account verification.", "error");
      return;
    }

    const transactionId = transactionInput.value.trim();
    const method = paymentMethod.value;

    if (transactionId.length < 4 || transactionId.length > 100) {
      showMessage(
        "Enter a valid transaction reference.",
        "error"
      );
      return;
    }

    if (!accounts[method]) {
      showMessage(
        "Please select a valid payment method.",
        "error"
      );
      return;
    }

    setPaymentEnabled(false);
    submitButton.textContent = "Submitting...";

    try {
      await addDoc(collection(db, "payments"), {
        uid: currentUser.uid,
        email: currentUser.email || "",
        fullName: "",
        transactionId: transactionId,
        paymentMethod: method,
        amountETB: 100,
        currency: "ETB",
        packageId: "all_courses",
        packageTitle: "All 7 Courses - Lifetime Access",
        status: "pending",
        createdAt: serverTimestamp()
      });

      showMessage(
        "Payment submitted successfully. Your request is pending administrator verification.",
        "success"
      );

      paymentForm.reset();
      updateAccountDetails();

    } catch (error) {
      console.error("Payment submission error:", error);

      showMessage(
        "Payment submission failed: " + error.message,
        "error"
      );

    } finally {
      submitButton.textContent = "Submit Payment for Verification";

      if (currentUser && accountVerified) {
        setPaymentEnabled(true);
      }
    }
  });
}
