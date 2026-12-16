
// FALMEX ACADEMY - Main JavaScript

// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");

    menuToggle.textContent =
      navbar.classList.contains("active") ? "✕" : "☰";
  });

  navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navbar.classList.remove("active");
      menuToggle.textContent = "☰";
    });
  });
}

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
  ".course-card, .founder-card, .section-heading"
);

revealElements.forEach(element => {
  element.style.opacity = "0";
  element.style.transform = "translateY(25px)";
  element.style.transition = "opacity .7s ease, transform .7s ease";
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach(element => observer.observe(element));

// Footer year
const footerYear = document.querySelector("footer p");

console.log("FALMEX ACADEMY loaded successfully!");
console.log("Founder: Felmata Adam");
console.log("Department: Natural Resources Management");
console.log("Academic Level: Second Year");
