document.getElementById("year").textContent = new Date().getFullYear();

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formNote.textContent = "Thanks! This form isn't connected yet — hook it up to an email service or backend to receive messages.";
  contactForm.reset();
});

const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
}

// Reading-progress ribbon: each segment fills as the reader scrolls
// through its matching section, like a bookmark ribbon through a book.
const bandSegs = document.querySelectorAll(".band-seg");
if (bandSegs.length) {
  const segments = Array.from(bandSegs)
    .map((seg) => ({
      fill: seg.querySelector(".band-fill"),
      section: document.getElementById(seg.dataset.section),
    }))
    .filter((s) => s.fill && s.section);

  let ticking = false;

  const indexBand = document.querySelector(".index-band");

  function updateBand() {
    const stickyOffset =
      document.querySelector(".site-header").offsetHeight +
      indexBand.offsetHeight;
    segments.forEach(({ fill, section }) => {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY - stickyOffset;
      const progress = (window.scrollY - sectionTop) / rect.height;
      fill.style.setProperty("--fill", Math.min(1, Math.max(0, progress)));
    });
    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      requestAnimationFrame(updateBand);
      ticking = true;
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  updateBand();
}
