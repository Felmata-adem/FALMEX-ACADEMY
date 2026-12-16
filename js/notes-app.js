
const courseId = new URLSearchParams(window.location.search).get("course");

const course = notesData[courseId];

const courseTitle = document.getElementById("courseTitle");
const courseDescription = document.getElementById("courseDescription");
const courseCode = document.getElementById("courseCode");
const chapterList = document.getElementById("chapterList");
const notesContent = document.getElementById("notesContent");

function showError(message) {
  courseTitle.textContent = "Course Not Found";
  courseDescription.textContent = message;
  courseCode.textContent = "";
  chapterList.innerHTML = "";
  notesContent.innerHTML = `
    <h2>Course unavailable</h2>
    <p>${message}</p>
    <a href="index.html">Return to Notes Library</a>
  `;
}

if (!course) {
  showError("Please select a valid course from the Notes Library.");
} else {
  courseTitle.textContent = course.title;
  courseDescription.textContent = course.description;
  courseCode.textContent = "Course Code: " + course.code;

  function openChapter(index) {
    const chapter = course.chapters[index];

    if (!chapter) return;

    notesContent.innerHTML = `
      <h2>${chapter.title}</h2>
      ${chapter.content}
      <div class="note-box">
        <b>FALMEX ACADEMY</b><br>
        Learn More. Think Deeper. Achieve Greater.
      </div>
    `;

    document.querySelectorAll(".chapter-panel button")
      .forEach((button, buttonIndex) => {
        button.classList.toggle("active", buttonIndex === index);
      });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderChapters() {
    chapterList.innerHTML = "";

    if (!course.chapters || course.chapters.length === 0) {
      chapterList.textContent = "No chapters available yet.";
      return;
    }

    course.chapters.forEach((chapter, index) => {
      const button = document.createElement("button");

      button.textContent = chapter.title;
      button.type = "button";

      button.addEventListener("click", () => {
        openChapter(index);
      });

      chapterList.appendChild(button);
    });

    openChapter(0);
  }

  renderChapters();
}
