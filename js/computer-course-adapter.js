(function () {
  if (!notesData || !notesData.computer) return;

  const chapterObjects = [
    computerChapter1,
    computerChapter2,
    computerChapter3,
    computerChapter4,
    computerChapter5
  ];

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  function formatContent(value) {
    const text = String(value ?? "");

    if (/<[a-z][\s\S]*>/i.test(text)) {
      return text;
    }

    return text.split(/\n\s*\n/).map(function (paragraph) {
      return "<p>" + escapeHTML(paragraph).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  notesData.computer.chapters = chapterObjects.map(function (chapter, index) {
    const sections = Array.isArray(chapter.sections) ? chapter.sections : [];

    const content = sections.map(function (section) {
      return (
        "<section class='computer-note-section'>" +
        "<h3>" + escapeHTML(section.title) + "</h3>" +
        formatContent(section.content) +
        "</section>"
      );
    }).join("");

    return {
      title: chapter.title || "Chapter " + (index + 1),
      content: content || "<p>Chapter content is not available.</p>"
    };
  });
})();
