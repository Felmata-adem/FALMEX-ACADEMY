(() => {
  "use strict";

  const questions = window.ecologyQuestions || [];
  const $ = id => document.getElementById(id);

  let exam = [];
  let answers = {};
  let current = 0;
  let seconds = 7200;
  let timer = null;
  let submitted = false;

  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[c]);

  function startExam() {
    const chapter = $("chapterSelect").value;
    const amount = $("questionCount").value;

    let pool = questions.filter(q =>
      chapter === "all" || String(q.chapter) === chapter
    );

    if (!pool.length) {
      alert("No questions found for this chapter.");
      return;
    }

    pool = [...pool].sort(() => Math.random() - 0.5);
    exam = amount === "all" ? pool : pool.slice(0, Number(amount));

    answers = {};
    current = 0;
    seconds = 7200;
    submitted = false;

    $("welcomeScreen").hidden = true;
    $("resultScreen").hidden = true;
    $("examScreen").hidden = false;

    renderQuestion();
    updateTimer();

    clearInterval(timer);
    timer = setInterval(() => {
      if (submitted) return;
      seconds--;
      updateTimer();
      if (seconds <= 0) submitExam();
    }, 1000);
  }

  function updateTimer() {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    $("timer").textContent =
      [h,m,s].map(n => String(n).padStart(2,"0")).join(":");
    $("timer").style.color = seconds < 300 ? "#dc2626" : "";
  }

  function renderQuestion() {
    const q = exam[current];
    if (!q) return;

    $("questionCounter").textContent =
      `Question ${current + 1} of ${exam.length}`;
    $("progressBar").style.width =
      `${((current + 1) / exam.length) * 100}%`;

    $("questionArea").innerHTML = `
      <div class="question-meta">CHAPTER ${q.chapter} · NaRM221</div>
      <h2>${escapeHTML(q.question)}</h2>
      <div class="options">
        ${["A","B","C","D"].map(letter => `
          <label class="option ${answers[q.id] === letter ? "selected" : ""}">
            <input type="radio" name="answer" value="${letter}"
              ${answers[q.id] === letter ? "checked" : ""}>
            <span class="letter">${letter}</span>
            <span>${escapeHTML(q.options[letter])}</span>
          </label>
        `).join("")}
      </div>
    `;

    $("questionArea").querySelectorAll("input").forEach(input => {
      input.addEventListener("change", () => {
        answers[q.id] = input.value;
        renderQuestion();
      });
    });

    $("previousBtn").disabled = current === 0;
    $("nextBtn").textContent =
      current === exam.length - 1 ? "LAST QUESTION" : "NEXT →";
  }

  function submitExam() {
    if (submitted) return;

    const answered = Object.keys(answers).length;
    if (seconds > 0 && !confirm(
      `You answered ${answered} of ${exam.length} questions. Submit exam?`
    )) return;

    submitted = true;
    clearInterval(timer);

    const correct = exam.filter(q => answers[q.id] === q.answer).length;
    const wrong = answered - correct;
    const unanswered = exam.length - answered;
    const percent = Math.round((correct / exam.length) * 100);

    $("examScreen").hidden = true;
    $("resultScreen").hidden = false;

    $("scoreDisplay").textContent = `${percent}%`;
    $("resultDetails").innerHTML = `
      <div class="stat"><strong>${correct}</strong><span>Correct</span></div>
      <div class="stat"><strong>${wrong}</strong><span>Incorrect</span></div>
      <div class="stat"><strong>${unanswered}</strong><span>Unanswered</span></div>
      <div class="stat"><strong>${exam.length}</strong><span>Total</span></div>
    `;

    $("answerReview").innerHTML = exam.map((q,i) => {
      const user = answers[q.id];
      const right = user === q.answer;
      return `
        <article class="review-item">
          <h3>${i+1}. ${escapeHTML(q.question)}</h3>
          <p class="${right ? "correct" : "incorrect"}">
            Your answer: ${user || "Not answered"} ·
            Correct answer: ${q.answer}
          </p>
          <p><strong>${escapeHTML(q.options[q.answer])}</strong></p>
          <p>${escapeHTML(q.explanation)}</p>
        </article>
      `;
    }).join("");

    $("resultHeading").textContent =
      percent >= 80 ? "Excellent performance!" :
      percent >= 60 ? "Good effort. Keep improving!" :
      "Keep studying and try again.";
  }

  $("startExam").addEventListener("click", startExam);
  $("previousBtn").addEventListener("click", () => {
    if (current > 0) {
      current--;
      renderQuestion();
    }
  });
  $("nextBtn").addEventListener("click", () => {
    if (current < exam.length - 1) {
      current++;
      renderQuestion();
    }
  });
  $("submitBtn").addEventListener("click", submitExam);
  $("retryBtn").addEventListener("click", () => {
    $("resultScreen").hidden = true;
    $("welcomeScreen").hidden = false;
    clearInterval(timer);
  });

  $("availableQuestions").textContent = questions.length;
})();
