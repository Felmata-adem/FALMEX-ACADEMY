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

function escapeHTML(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatInline(text) {
  return text
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
}

function markdownToHTML(markdown) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const output = [];
  let paragraph = [];
  let listType = null;

  function closeParagraph() {
    if (paragraph.length) {
      output.push("<p>" + formatInline(paragraph.join(" ")) + "</p>");
      paragraph = [];
    }
  }

  function closeList() {
    if (listType) {
      output.push(listType === "ol" ? "</ol>" : "</ul>");
      listType = null;
    }
  }

  for (const originalLine of lines) {
    const line = originalLine.trim();

    if (!line) {
      closeParagraph();
      closeList();
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      closeParagraph();
      closeList();
      const level = heading[1].length;
      output.push(`<h${level}>${formatInline(escapeHTML(heading[2]))}</h${level}>`);
      continue;
    }

    if (/^[-*_]{3,}$/.test(line)) {
      closeParagraph();
      closeList();
      output.push("<hr>");
      continue;
    }

    const unordered = line.match(/^[-*+]\s+(.+)$/);
    const ordered = line.match(/^\d+[.)]\s+(.+)$/);

    if (unordered || ordered) {
      closeParagraph();
      const type = unordered ? "ul" : "ol";

      if (listType !== type) {
        closeList();
        output.push(type === "ol" ? "<ol>" : "<ul>");
        listType = type;
      }

      const item = unordered ? unordered[1] : ordered[1];
      output.push(`<li>${formatInline(escapeHTML(item))}</li>`);
      continue;
    }

    const quote = line.match(/^>\s?(.*)$/);
    if (quote) {
      closeParagraph();
      closeList();
      output.push(`<blockquote>${formatInline(escapeHTML(quote[1]))}</blockquote>`);
      continue;
    }

    closeList();
    paragraph.push(escapeHTML(line));
  }

  closeParagraph();
  closeList();

  return output.join("\n");
}

function prepareContent(content) {
  const trimmed = content.trim();

  // Keep chapters that begin with HTML as HTML.
  // Convert Markdown chapters into formatted HTML.
  if (/^<(div|section|article|h[1-6]|p|ul|ol|table)\b/i.test(trimmed)) {
    return content;
  }

  return markdownToHTML(content);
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
      <div class="chapter-notes">
        <h2>${chapter.title}</h2>
        ${prepareContent(chapter.content)}
        <div class="note-box">
          <b>FALMEX ACADEMY</b><br>
          Learn More. Think Deeper. Achieve Greater.
        </div>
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
      button.addEventListener("click", () => openChapter(index));
      chapterList.appendChild(button);
    });

    openChapter(0);
  }

  renderChapters();
}
