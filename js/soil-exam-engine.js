(() => {
"use strict";

const questions = window.soilQuestions || [];
const $ = id => document.getElementById(id);

let examQuestions = [];
let answers = [];
let current = 0;
let timeLeft = 120 * 60;
let timer = null;
let submitted = false;

const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[c]));

function showQuestion() {
  const q = examQuestions[current];

  $("questionCounter").textContent =
    `Question ${current + 1} of ${examQuestions.length}`;

  $("progressBar").style.width =
    `${((current + 1) / examQuestions.length) * 100}%`;

  $("questionArea").innerHTML = `
    <div class="question-card">
      <p class="question-chapter">CHAPTER ${q.chapter}</p>
      <h2>${escapeHTML(q.question)}</h2>
      <div class="options-list">
        ${["A", "B", "C", "D"].map(letter => `
          <label class="option-label">
            <input type="radio" name="answer" value="${letter}"
              ${answers[current] === letter ? "checked" : ""}>
            <span>${letter}. ${escapeHTML(q.options[letter])}</span>
          </label>
        `).join("")}
      </div>
    </div>
  `;

  $("questionArea").querySelectorAll('input[name="answer"]').forEach(input => {
    input.addEventListener("change", () => {
      answers[current] = input.value;
    });
  });

  $("previousBtn").disabled = current === 0;
  $("nextBtn").classList.toggle("hidden", current === examQuestions.length - 1);
  $("submitBtn").classList.toggle("hidden", current !== examQuestions.length - 1);
}

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  $("timer").textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  if (timeLeft <= 0) {
    submitExam();
    return;
  }

  timeLeft--;
}

function startExam() {
  const chapter = $("chapterSelect").value;
  const count = $("questionCount").value;

  let pool = questions.filter(q =>
    chapter === "all" || String(q.chapter) === chapter
  );

  if (!pool.length) {
    alert("No questions are available for this chapter.");
    return;
  }

  pool = [...pool].sort(() => Math.random() - 0.5);

  examQuestions = count === "all"
    ? pool
    : pool.slice(0, Number(count));

  answers = new Array(examQuestions.length).fill(null);
  current = 0;
  timeLeft = 120 * 60;
  submitted = false;

  $("welcomeScreen").classList.add("hidden");
  $("resultScreen").classList.add("hidden");
  $("examScreen").classList.remove("hidden");

  showQuestion();
  clearInterval(timer);
  updateTimer();
  timer = setInterval(updateTimer, 1000);
}

function submitExam() {
  if (submitted) return;

  submitted = true;
  clearInterval(timer);

  const correct = examQuestions.filter(
    (q, i) => answers[i] === q.answer
  ).length;

  const unanswered = answers.filter(a => a === null).length;
  const incorrect = examQuestions.length - correct - unanswered;
  const percentage = (correct / examQuestions.length * 100).toFixed(1);

  $("examScreen").classList.add("hidden");
  $("resultScreen").classList.remove("hidden");

  $("scoreDisplay").innerHTML = `
    <div class="final-score">${percentage}%</div>
    <h2>${correct} / ${examQuestions.length} Correct</h2>
    <p>Incorrect: ${incorrect}</p>
    <p>Unanswered: ${unanswered}</p>
  `;

  $("resultDetails").innerHTML = `
    <p>${
      percentage >= 80
        ? "Excellent performance! Keep up the strong work."
        : percentage >= 50
          ? "Good effort. Review the explanations and strengthen weak areas."
          : "Keep studying the notes and try the examination again."
    }</p>
  `;

  $("answerReview").innerHTML = `
    <h2>Answer Review and Explanations</h2>
    ${examQuestions.map((q, i) => {
      const isCorrect = answers[i] === q.answer;
      const yourAnswer = answers[i] === null
        ? "Not answered"
        : `${answers[i]}. ${q.options[answers[i]]}`;

      return `
        <article class="review-item">
          <h3>Question ${i + 1} · Chapter ${q.chapter}</h3>
          <p>${escapeHTML(q.question)}</p>
          <p class="${isCorrect ? "correct-answer" : "wrong-answer"}">
            Your answer: ${escapeHTML(yourAnswer)}
          </p>
          <p class="correct-answer">
            Correct answer: ${q.answer}. ${escapeHTML(q.options[q.answer])}
          </p>
          <p><strong>Explanation:</strong>
            ${escapeHTML(q.explanation || "No additional explanation was included in the source notes.")}
          </p>
        </article>
      `;
    }).join("")}
  `;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

$("startExam").addEventListener("click", startExam);

$("previousBtn").addEventListener("click", () => {
  if (current > 0) {
    current--;
    showQuestion();
  }
});

$("nextBtn").addEventListener("click", () => {
  if (current < examQuestions.length - 1) {
    current++;
    showQuestion();
  }
});

$("submitBtn").addEventListener("click", () => {
  if (confirm("Are you sure you want to submit your examination?")) {
    submitExam();
  }
});

$("retryBtn").addEventListener("click", () => {
  clearInterval(timer);
  $("resultScreen").classList.add("hidden");
  $("welcomeScreen").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

if (!questions.length) {
  $("startExam").disabled = true;
  $("startExam").textContent = "QUESTION BANK NOT LOADED";
}
})();
