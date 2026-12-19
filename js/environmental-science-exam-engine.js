(() => {
  "use strict";

  const questions = window.environmentalQuestions || [];

  const $ = id => document.getElementById(id);

  const welcome = $("welcomeScreen");
  const examScreen = $("examScreen");
  const resultScreen = $("resultScreen");

  const chapterSelect = $("chapterSelect");
  const difficultySelect = $("difficultySelect");
  const questionCount = $("questionCount");

  const startBtn = $("startExam");
  const previousBtn = $("previousBtn");
  const nextBtn = $("nextBtn");
  const submitBtn = $("submitBtn");
  const retryBtn = $("retryBtn");

  const counter = $("questionCounter");
  const timer = $("timer");
  const progressBar = $("progressBar");
  const questionArea = $("questionArea");

  let examQuestions = [];
  let answers = {};
  let currentIndex = 0;
  let remainingSeconds = 7200;
  let timerInterval = null;
  let examFinished = false;

  function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function startExam() {
    const chapter = chapterSelect.value;
    const difficulty = difficultySelect.value;
    const count = questionCount.value;

    let filtered = questions.filter(q => {
      const chapterMatch =
        chapter === "all" || String(q.c) === chapter;

      const difficultyMatch =
        difficulty === "all" || q.d === difficulty;

      return chapterMatch && difficultyMatch;
    });

    if (!filtered.length) {
      alert("No questions available for this selection.");
      return;
    }

    examQuestions = shuffle(filtered);

    if (count !== "all") {
      examQuestions = examQuestions.slice(0, Number(count));
    }

    if (!examQuestions.length) {
      alert("No questions available.");
      return;
    }

    answers = {};
    currentIndex = 0;
    remainingSeconds = 7200;
    examFinished = false;

    welcome.classList.add("hidden");
    resultScreen.classList.add("hidden");
    examScreen.classList.remove("hidden");

    renderQuestion();
    updateTimer();

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
      remainingSeconds--;
      updateTimer();

      if (remainingSeconds <= 0) {
        finishExam(true);
      }
    }, 1000);
  }

  function updateTimer() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;

    timer.textContent =
      String(minutes).padStart(2, "0") + ":" +
      String(seconds).padStart(2, "0");

    timer.style.color =
      remainingSeconds <= 300 ? "#ff5252" : "";
  }

  function renderQuestion() {
    const q = examQuestions[currentIndex];

    counter.textContent =
      `Question ${currentIndex + 1} of ${examQuestions.length}`;

    progressBar.style.width =
      `${((currentIndex + 1) / examQuestions.length) * 100}%`;

    let html = `
      <div class="question-content">
        <p class="question-number">
          Chapter ${q.c} · ${q.d.toUpperCase()}
        </p>

        <h2>${q.q}</h2>

        <div class="options-list">
    `;

    q.o.forEach((option, index) => {
      const selected = answers[currentIndex] === index;

      html += `
        <label class="option-item ${selected ? "selected" : ""}">
          <input
            type="radio"
            name="examAnswer"
            value="${index}"
            ${selected ? "checked" : ""}
          >
          <span>${String.fromCharCode(65 + index)}. ${option}</span>
        </label>
      `;
    });

    html += `
        </div>
      </div>
    `;

    questionArea.innerHTML = html;

    questionArea.querySelectorAll('input[name="examAnswer"]')
      .forEach(input => {
        input.addEventListener("change", () => {
          answers[currentIndex] = Number(input.value);
          renderQuestion();
        });
      });

    previousBtn.disabled = currentIndex === 0;

    const lastQuestion = currentIndex === examQuestions.length - 1;

    nextBtn.classList.toggle("hidden", lastQuestion);
    submitBtn.classList.toggle("hidden", !lastQuestion);
  }

  function finishExam(timeUp = false) {
    if (examFinished) return;

    const answered = Object.keys(answers).length;
    const unanswered = examQuestions.length - answered;

    if (!timeUp && unanswered > 0) {
      const proceed = confirm(
        `You have ${unanswered} unanswered question(s). Submit anyway?`
      );

      if (!proceed) return;
    } else if (!timeUp) {
      if (!confirm("Are you sure you want to submit your examination?")) {
        return;
      }
    }

    examFinished = true;
    clearInterval(timerInterval);

    let correct = 0;

    examQuestions.forEach((q, index) => {
      if (answers[index] === q.a) correct++;
    });

    const total = examQuestions.length;
    const wrong = answered - correct;
    const percentage = (correct / total) * 100;

    examScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    $("scoreDisplay").innerHTML = `
      <div class="final-score">
        <h2>${correct} / ${total}</h2>
        <p>${percentage.toFixed(1)}%</p>
        <h3>${percentage >= 90 ? "Excellent Performance" :
          percentage >= 75 ? "Very Good Performance" :
          percentage >= 50 ? "Good Effort" : "Keep Practicing"}</h3>
      </div>
    `;

    $("resultDetails").innerHTML = `
      <div class="exam-info">
        <div><strong>${correct}</strong><span>Correct</span></div>
        <div><strong>${wrong}</strong><span>Wrong</span></div>
        <div><strong>${unanswered}</strong><span>Unanswered</span></div>
      </div>
      <p>${timeUp ? "Time is up. " : ""}Examination completed.</p>
    `;

    let reviewHTML = "<h2>Answer Review</h2>";

    examQuestions.forEach((q, index) => {
      const selected = answers[index];
      const isCorrect = selected === q.a;

      reviewHTML += `
        <article class="review-item">
          <h3>${index + 1}. ${q.q}</h3>
          <p><strong>Your answer:</strong>
            ${selected === undefined
              ? "Not answered"
              : String.fromCharCode(65 + selected) + ". " + q.o[selected]}
          </p>
          <p><strong>Correct answer:</strong>
            ${String.fromCharCode(65 + q.a)}. ${q.o[q.a]}
          </p>
          <p class="review-status ${isCorrect ? "correct" : "incorrect"}">
            ${isCorrect ? "Correct" : "Incorrect"}
          </p>
          <p><strong>Explanation:</strong> ${q.e}</p>
        </article>
      `;
    });

    $("answerReview").innerHTML = reviewHTML;

    resultScreen.scrollIntoView({ behavior: "smooth" });
  }

  function retryExam() {
    clearInterval(timerInterval);

    answers = {};
    examQuestions = [];
    currentIndex = 0;
    remainingSeconds = 7200;
    examFinished = false;

    resultScreen.classList.add("hidden");
    examScreen.classList.add("hidden");
    welcome.classList.remove("hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  startBtn.addEventListener("click", startExam);

  previousBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentIndex < examQuestions.length - 1) {
      currentIndex++;
      renderQuestion();
    }
  });

  submitBtn.addEventListener("click", () => finishExam(false));

  retryBtn.addEventListener("click", retryExam);

  if (questions.length !== 50) {
    console.warn("Expected 50 questions. Found:", questions.length);
  }

  console.log(
    "FALMEX Environmental Science Exam Engine loaded:",
    questions.length,
    "questions"
  );
})();
