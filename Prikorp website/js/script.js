// script.js

document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");

  const observerOptions = {
    threshold: 0.2
  };

  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // If it's a grid container, stagger its children
        if (entry.target.classList.contains("stagger-container")) {
          const children = entry.target.querySelectorAll(".reveal-item");
          children.forEach((child, index) => {
            setTimeout(() => {
              child.classList.add("active");
            }, index * 200); // 200ms delay between each card
          });
        } else {
          // Normal reveal
          entry.target.classList.add("active");
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  reveals.forEach(reveal => {
    revealOnScroll.observe(reveal);
  });
});
