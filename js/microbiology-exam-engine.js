"use strict";

/* FALMEX ACADEMY - MICROBIOLOGY EXAM ENGINE */

const $ = id => document.getElementById(id);
const questionBank = window.microbiologyQuestions || [];

let examQuestions = [];
let answers = {};
let currentQuestion = 0;
let remainingSeconds = 120 * 60;
let timerInterval = null;
let submitted = false;

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startExam() {
  const chapter = $("chapterSelect").value;
  const difficulty = $("difficultySelect").value;
  const count = $("questionCount").value;

  let selected = questionBank.filter(q =>
    (chapter === "all" || q.chapter === Number(chapter)) &&
    (difficulty === "all" || q.difficulty === difficulty)
  );

  if (!selected.length) {
    alert("No questions are available for this selection.");
    return;
  }

  examQuestions = shuffle(selected);

  if (count !== "all") {
    examQuestions = examQuestions.slice(0, Number(count));
  }

  answers = {};
  currentQuestion = 0;
  submitted = false;
  remainingSeconds = 120 * 60;

  $("welcomeScreen").classList.add("hidden");
  $("resultScreen").classList.add("hidden");
  $("examScreen").classList.remove("hidden");

  renderQuestion();
  updateTimer();
  startTimer();
}

function renderQuestion() {
  const q = examQuestions[currentQuestion];
  const letters = ["A", "B", "C", "D"];

  $("questionCounter").textContent =
    `Question ${currentQuestion + 1} of ${examQuestions.length}`;

  $("progressBar").style.width =
    `${((currentQuestion + 1) / examQuestions.length) * 100}%`;

  $("questionArea").innerHTML = `
    <div class="question-meta">
      CHAPTER ${q.chapter} · ${q.difficulty.toUpperCase()}
    </div>
    <h2>${currentQuestion + 1}. ${q.question}</h2>
    <div class="options-list">
      ${q.options.map((option, index) => `
        <label class="option ${answers[currentQuestion] === index ? "selected" : ""}">
          <input type="radio" name="answer" value="${index}"
            ${answers[currentQuestion] === index ? "checked" : ""}>
          <span><strong>${letters[index]}.</strong> ${option}</span>
        </label>
      `).join("")}
    </div>
  `;

  document.querySelectorAll('input[name="answer"]').forEach(input => {
    input.addEventListener("change", event => {
      answers[currentQuestion] = Number(event.target.value);
      renderQuestion();
    });
  });

  $("previousBtn").disabled = currentQuestion === 0;

  const last = currentQuestion === examQuestions.length - 1;
  $("nextBtn").classList.toggle("hidden", last);
  $("submitBtn").classList.toggle("hidden", !last);
}

function updateTimer() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  $("timer").textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  $("timer").classList.toggle("time-warning", remainingSeconds <= 300);
}

function startTimer() {
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    remainingSeconds--;
    updateTimer();

    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      alert("Time is over. Your examination will be submitted automatically.");
      showResult();
    }
  }, 1000);
}

function showResult() {
  if (submitted) return;

  submitted = true;
  clearInterval(timerInterval);

  let correct = 0;
  let unanswered = 0;

  examQuestions.forEach((q, index) => {
    if (answers[index] === undefined) unanswered++;
    else if (answers[index] === q.answer) correct++;
  });

  const total = examQuestions.length;
  const wrong = total - correct - unanswered;
  const percentage = Math.round((correct / total) * 100);
  const elapsed = 120 * 60 - remainingSeconds;
  const duration =
    `${Math.floor(elapsed / 60)}m ${elapsed % 60}s`;

  $("examScreen").classList.add("hidden");
  $("resultScreen").classList.remove("hidden");

  $("scoreDisplay").textContent = `${percentage}%`;

  $("resultDetails").innerHTML = `
    <p><strong>${correct}</strong> Correct ·
    <strong>${wrong}</strong> Incorrect ·
    <strong>${unanswered}</strong> Unanswered</p>
    <p>${correct} out of ${total} questions · Time: ${duration}</p>
    <p>${percentage >= 80 ? "Excellent performance!" :
      percentage >= 60 ? "Good work. Keep improving!" :
      "Review the explanations and strengthen your understanding."}</p>
  `;

  const letters = ["A", "B", "C", "D"];

  $("answerReview").innerHTML = `
    <h2 style="margin:25px 0 15px">Detailed Answer Review</h2>
    ${examQuestions.map((q, index) => {
      const userAnswer = answers[index];
      const isCorrect = userAnswer === q.answer;

      return `
        <article class="review-item ${isCorrect ? "correct" : ""}">
          <p><strong>Q${index + 1}. ${q.question}</strong></p>
          <p class="${isCorrect ? "correct-text" : "wrong-text"}">
            Your answer: ${userAnswer === undefined ?
              "Not answered" :
              letters[userAnswer] + ". " + q.options[userAnswer]}
          </p>
          <p class="correct-text">
            Correct answer: ${letters[q.answer]}. ${q.options[q.answer]}
          </p>
          <p class="explanation">
            <strong>Explanation:</strong> ${q.explanation}
          </p>
        </article>
      `;
    }).join("")}
  `;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

$("startExam").addEventListener("click", startExam);

$("previousBtn").addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
});

$("nextBtn").addEventListener("click", () => {
  if (currentQuestion < examQuestions.length - 1) {
    currentQuestion++;
    renderQuestion();
  }
});

$("submitBtn").addEventListener("click", () => {
  const unanswered = examQuestions.length - Object.keys(answers).length;

  if (unanswered > 0 &&
      !confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`)) {
    return;
  }

  showResult();
});

$("retryBtn").addEventListener("click", () => {
  clearInterval(timerInterval);
  $("resultScreen").classList.add("hidden");
  $("welcomeScreen").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

console.log(
  `FALMEX Microbiology Exam Engine loaded: ${questionBank.length} questions.`
);
