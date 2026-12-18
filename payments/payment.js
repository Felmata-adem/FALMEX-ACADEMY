import { auth, db } from "../js/firebase.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
  addDoc,
  collection,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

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

const method = document.getElementById("paymentMethod");
const details = document.getElementById("accountDetails");
const form = document.getElementById("paymentForm");
const transactionInput = document.getElementById("transactionId");
const submitButton = document.getElementById("submitPayment");
const message = document.getElementById("paymentMessage");

let currentUser = null;

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

method.addEventListener("change", () => {
  const account = accounts[method.value];

  details.innerHTML = `
    <strong>${account.name}</strong>
    <div class="account-number">${account.number}</div>
    <div>Account Name: ${account.owner}</div>
  `;
});

onAuthStateChanged(auth, (user) => {
  if (!user) {
    currentUser = null;
    showMessage("Please log in before submitting a payment.", "error");
    submitButton.disabled = true;
    setTimeout(() => {
      window.location.href = "../login.html";
    }, 1800);
    return;
  }

  currentUser = user;
  submitButton.disabled = false;
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!currentUser) {
    showMessage("Please log in before submitting your payment.", "error");
    return;
  }

  const transactionId = transactionInput.value.trim();
  const paymentMethod = method.value;

  if (transactionId.length < 4 || transactionId.length > 100) {
    showMessage("Enter a valid transaction reference.", "error");
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";

  try {
    await addDoc(collection(db, "payments"), {
      uid: currentUser.uid,
      email: currentUser.email,
      packageId: "all_courses",
      packageTitle: "All 7 Courses - Lifetime Access",
      amountETB: 100,
      currency: "ETB",
      paymentMethod,
      transactionId,
      status: "pending",
      createdAt: serverTimestamp()
    });

    showMessage(
      "Payment request submitted successfully. Status: PENDING. Your courses will unlock after administrator verification and approval.",
      "success"
    );

    form.reset();
    method.value = "cbe";
    details.innerHTML = `
      <strong>Commercial Bank of Ethiopia</strong>
      <div class="account-number">1000723833926</div>
      <div>Account Name: FELMAT-ADEM-AHMED</div>
    `;

  } catch (error) {
    console.error("Payment submission error:", error);

    showMessage(
      "Payment submission failed. Please check your connection or contact the administrator.",
      "error"
    );
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Submit Payment for Verification";
  }
});
