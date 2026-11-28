const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

const scrollProgress = document.querySelector(".scroll-progress");
let progressFrame = 0;

const updateScrollProgress = () => {
  if (progressFrame) return;
  progressFrame = window.requestAnimationFrame(() => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    progressFrame = 0;
  });
};

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll([
    ".hero-eyebrow",
    ".hero-name",
    ".hero-copy",
    ".hero-portrait",
    ".hero-stats",
    ".scroll-cue",
    ".section-heading",
    ".about-intro",
    ".profile-facts",
    ".section-title-row",
    ".service-card",
    ".project-card",
    ".toolkit-grid article",
    ".timeline-item",
    ".journey-side > *",
    ".contact-copy",
    ".contact-details",
    ".site-footer",
  ].join(", "));

  [".service-grid", ".project-grid", ".toolkit-grid", ".timeline"].forEach((groupSelector) => {
    document.querySelectorAll(groupSelector).forEach((group) => {
      group.querySelectorAll(":scope > *").forEach((item, index) => {
        item.style.setProperty("--reveal-delay", `${index * 85}ms`);
      });
    });
  });

  [".hero-eyebrow", ".hero-name", ".hero-copy", ".hero-portrait", ".hero-stats", ".scroll-cue"].forEach((selector, index) => {
    document.querySelector(selector).style.setProperty("--reveal-delay", `${index * 90}ms`);
  });

  document.documentElement.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

  revealTargets.forEach((target) => {
    target.classList.add("reveal");
    revealObserver.observe(target);
  });
}

const messageForm = document.querySelector("#message-form");
const formStatus = document.querySelector("#form-status");

messageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!messageForm.reportValidity()) return;

  const formData = new FormData(messageForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const company = formData.get("company").trim();
  const message = formData.get("message").trim();
  const subject = `Portfolio inquiry from ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "Not provided"}`,
    "",
    message,
  ].join("\n");

  formStatus.textContent = "Opening your email app…";
  window.location.href = `mailto:ravindramo.tech@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
