import { auth, db } from "../js/firebase.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  writeBatch,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const table = document.getElementById("paymentsTable");
const message = document.getElementById("message");
const adminEmail = document.getElementById("adminEmail");
const refreshButton = document.getElementById("refreshButton");

let currentAdmin = null;
let loading = false;

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function formatDate(timestamp) {
  if (!timestamp || typeof timestamp.toDate !== "function") {
    return "Not available";
  }
  return timestamp.toDate().toLocaleString();
}

async function loadPayments() {
  if (!currentAdmin || loading) return;

  loading = true;
  refreshButton.disabled = true;
  table.innerHTML = `
    <tr><td colspan="7" class="empty">Loading payment requests...</td></tr>
  `;

  try {
    const paymentsQuery = query(
      collection(db, "payments"),
      where("status", "==", "pending")
    );

    const snapshot = await getDocs(paymentsQuery);

    document.getElementById("pendingCount").textContent = snapshot.size;
    document.getElementById("totalCount").textContent = snapshot.size;

    if (snapshot.empty) {
      table.innerHTML = `
        <tr><td colspan="7" class="empty">No pending payment requests.</td></tr>
      `;
      return;
    }

    const rows = await Promise.all(snapshot.docs.map(async paymentDoc => {
      const payment = paymentDoc.data();

      let studentName = "Student";
      try {
        const userSnapshot = await getDoc(
          doc(db, "users", payment.uid)
        );
        if (userSnapshot.exists()) {
          studentName = userSnapshot.data().fullName || "Student";
        }
      } catch (error) {
        console.warn("Could not load student profile:", error);
      }

      return `
        <tr>
          <td>
            <strong>${escapeHTML(studentName)}</strong><br>
            ${escapeHTML(payment.email)}
          </td>
          <td>${escapeHTML(payment.paymentMethod)}</td>
          <td>${escapeHTML(payment.amountETB)} ${escapeHTML(payment.currency)}</td>
          <td>${escapeHTML(payment.transactionId)}</td>
          <td>${escapeHTML(formatDate(payment.createdAt))}</td>
          <td><span class="status">PENDING</span></td>
          <td>
            <button class="approve"
              data-action="approve"
              data-id="${escapeHTML(paymentDoc.id)}"
              data-uid="${escapeHTML(payment.uid)}">
              Approve
            </button>
            <button class="reject"
              data-action="reject"
              data-id="${escapeHTML(paymentDoc.id)}">
              Reject
            </button>
          </td>
        </tr>
      `;
    }));

    table.innerHTML = rows.join("");

  } catch (error) {
    console.error("Payment loading error:", error);
    table.innerHTML = `
      <tr><td colspan="7" class="empty">
        Could not load payments. Check Firestore permissions and connection.
      </td></tr>
    `;
    showMessage(error.message, "error");
  } finally {
    loading = false;
    refreshButton.disabled = false;
  }
}

async function approvePayment(paymentId, studentUid, button) {
  if (!confirm(
    "Have you verified that this student actually paid 100 ETB? Approve and unlock all seven courses?"
  )) return;

  button.disabled = true;

  try {
    const batch = writeBatch(db);

    const paymentRef = doc(db, "payments", paymentId);
    const accessRef = doc(
      db,
      "users",
      studentUid,
      "courseAccess",
      "all_courses"
    );

    batch.update(paymentRef, {
      status: "approved",
      reviewedAt: serverTimestamp(),
      reviewedBy: currentAdmin.uid
    });

    batch.set(accessRef, {
      packageId: "all_courses",
      grantedAt: serverTimestamp(),
      grantedBy: currentAdmin.uid
    });

    await batch.commit();

    showMessage(
      "Payment approved. Lifetime access to all seven courses has been granted.",
      "success"
    );

    await loadPayments();

  } catch (error) {
    console.error("Approval error:", error);
    showMessage(
      "Approval failed: " + error.message,
      "error"
    );
    button.disabled = false;
  }
}

async function rejectPayment(paymentId, button) {
  const reason = prompt("Enter the reason for rejecting this payment:");
  if (reason === null) return;

  if (!reason.trim()) {
    alert("Please enter a rejection reason.");
    return;
  }

  if (!confirm("Are you sure you want to reject this payment?")) return;

  button.disabled = true;

  try {
    const batch = writeBatch(db);

    batch.update(doc(db, "payments", paymentId), {
      status: "rejected",
      reviewedAt: serverTimestamp(),
      reviewedBy: currentAdmin.uid,
      rejectionReason: reason.trim()
    });

    await batch.commit();

    showMessage("Payment request rejected.", "success");
    await loadPayments();

  } catch (error) {
    console.error("Rejection error:", error);
    showMessage("Rejection failed: " + error.message, "error");
    button.disabled = false;
  }
}

table.addEventListener("click", async event => {
  const button = event.target.closest("button[data-action]");
  if (!button || button.disabled) return;

  const action = button.dataset.action;
  const paymentId = button.dataset.id;

  if (action === "approve") {
    await approvePayment(paymentId, button.dataset.uid, button);
  } else if (action === "reject") {
    await rejectPayment(paymentId, button);
  }
});

refreshButton.addEventListener("click", loadPayments);

onAuthStateChanged(auth, async user => {
  if (!user) {
    window.location.href = "../login.html";
    return;
  }

  try {
    const profile = await getDoc(doc(db, "users", user.uid));

    if (!profile.exists() || profile.data().role !== "admin") {
      adminEmail.textContent = "Access denied. Administrator account required.";
      showMessage("Your account does not have admin permission.", "error");
      table.innerHTML = `
        <tr><td colspan="7" class="empty">Administrator access required.</td></tr>
      `;
      return;
    }

    currentAdmin = user;
    adminEmail.textContent = "Administrator: " + user.email;

    await loadPayments();

  } catch (error) {
    console.error("Admin verification error:", error);
    showMessage("Could not verify administrator access: " + error.message, "error");
  }
});
