(() => {
  "use strict";

  const bank = window.inclusivenessQuestions || [];
  const $ = id => document.getElementById(id);

  const welcome = $("welcomeScreen");
  const examScreen = $("examScreen");
  const resultScreen = $("resultScreen");
  const chapterSelect = $("chapterSelect");
  const countSelect = $("questionCount");
  const timerDisplay = $("timer");

  let questions = [];
  let answers = {};
  let current = 0;
  let secondsLeft = 120 * 60;
  let timerInterval = null;
  let submitted = false;

  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[c]);

  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startExam() {
    if (!bank.length) {
      alert("Question bank could not be loaded. Please refresh the page.");
      return;
    }

    const chapter = chapterSelect.value;
    const amount = countSelect.value;

    let available = bank.filter(q =>
      chapter === "all" || String(q.chapter) === chapter
    );

    if (!available.length) {
      alert("No questions are available for this selection.");
      return;
    }

    questions = shuffle(available);
    if (amount !== "all") {
      questions = questions.slice(0, Math.min(Number(amount), questions.length));
    }

    answers = {};
    current = 0;
    secondsLeft = 120 * 60;
    submitted = false;

    welcome.hidden = true;
    resultScreen.hidden = true;
    examScreen.hidden = false;

    $("totalQuestions").textContent = questions.length;
    renderQuestion();
    updateTimer();
    timerInterval = setInterval(() => {
      secondsLeft--;
      updateTimer();
      if (secondsLeft <= 0) submitExam(true);
    }, 1000);
  }

  function updateTimer() {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    timerDisplay.textContent =
      `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    timerDisplay.classList.toggle("timer-warning", secondsLeft <= 300);
  }

  function renderQuestion() {
    const q = questions[current];
    if (!q) return;

    $("questionCounter").textContent =
      `Question ${current + 1} of ${questions.length}`;
    $("chapterLabel").textContent = `Chapter ${q.chapter}`;
    $("questionText").textContent = q.question;

    const optionsArea = $("optionsArea");
    optionsArea.innerHTML = "";

    for (const letter of ["A", "B", "C", "D"]) {
      const label = document.createElement("label");
      label.className = "option";
      label.innerHTML = `
        <input type="radio" name="answer" value="${letter}"
          ${answers[q.id] === letter ? "checked" : ""}>
        <span><strong>${letter}.</strong> ${escapeHTML(q.options[letter])}</span>
      `;
      label.querySelector("input").addEventListener("change", () => {
        answers[q.id] = letter;
        updateProgress();
      });
      optionsArea.appendChild(label);
    }

    $("previousBtn").disabled = current === 0;
    $("nextBtn").disabled = current === questions.length - 1;
    $("progressBar").style.width =
      `${((current + 1) / questions.length) * 100}%`;

    updateProgress();
  }

  function updateProgress() {
    const answered = questions.filter(q => answers[q.id]).length;
    $("answeredCount").textContent = answered;
    $("unansweredCount").textContent = questions.length - answered;
  }

  function submitExam(timeExpired = false) {
    if (submitted) return;

    if (!timeExpired && !confirm("Are you sure you want to submit your exam?")) {
      return;
    }

    submitted = true;
    clearInterval(timerInterval);

    const correct = questions.filter(q => answers[q.id] === q.answer).length;
    const wrong = questions.filter(q => answers[q.id] && answers[q.id] !== q.answer).length;
    const unanswered = questions.filter(q => !answers[q.id]).length;
    const percentage = Math.round((correct / questions.length) * 100);

    examScreen.hidden = true;
    resultScreen.hidden = false;

    $("scoreDisplay").textContent = `${percentage}%`;
    $("correctCount").textContent = correct;
    $("wrongCount").textContent = wrong;
    $("blankCount").textContent = unanswered;
    $("resultMessage").textContent = timeExpired
      ? "Time expired. Your exam was submitted automatically."
      : percentage >= 80
        ? "Excellent performance. Keep studying."
        : percentage >= 50
          ? "Good effort. Review the explanations and improve."
          : "Keep practising. Review each explanation and try again.";

    const review = $("answerReview");
    review.innerHTML = "";

    questions.forEach((q, index) => {
      const chosen = answers[q.id] || "Not answered";
      const isCorrect = answers[q.id] === q.answer;
      const item = document.createElement("article");
      item.className = "review-item";

      const options = ["A", "B", "C", "D"].map(letter => `
        <li class="${letter === q.answer ? "correct-option" : ""}">
          <strong>${letter}.</strong> ${escapeHTML(q.options[letter])}
          ${letter === q.answer ? " ✓ Correct answer" : ""}
        </li>
      `).join("");

      item.innerHTML = `
        <h3>Question ${index + 1} · Chapter ${q.chapter}</h3>
        <p>${escapeHTML(q.question)}</p>
        <p class="${isCorrect ? "review-correct" : "review-wrong"}">
          Your answer: ${escapeHTML(chosen)}
          ${isCorrect ? " ✓" : " ✗"}
        </p>
        <p><strong>Correct answer: ${q.answer}</strong></p>
        <ul>${options}</ul>
        <p class="explanation"><strong>Explanation:</strong>
          ${escapeHTML(q.explanation)}</p>
      `;
      review.appendChild(item);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  $("startExam").addEventListener("click", startExam);
  $("previousBtn").addEventListener("click", () => {
    if (current > 0) {
      current--;
      renderQuestion();
    }
  });
  $("nextBtn").addEventListener("click", () => {
    if (current < questions.length - 1) {
      current++;
      renderQuestion();
    }
  });
  $("submitBtn").addEventListener("click", () => submitExam(false));
  $("retryBtn").addEventListener("click", () => {
    clearInterval(timerInterval);
    resultScreen.hidden = true;
    welcome.hidden = false;
  });

  $("bankCount").textContent = bank.length;
  $("bankStatus").textContent = bank.length
    ? `${bank.length} questions loaded successfully`
    : "Question bank failed to load";
})();
