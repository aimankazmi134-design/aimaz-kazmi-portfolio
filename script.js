// Personal configuration: update these values when the profile details are confirmed.
const SITE_CONFIG = {
  githubUrl: "", // Add the correct GitHub profile URL here.
  professionalEmail: "" // Add a professional email address here when available.
};

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navLinks?.classList.toggle("open", !isOpen);
  });

  navLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.setAttribute("aria-label", "Open navigation");
    });
  });

  document.querySelectorAll("[data-github-link]").forEach(link => {
    if (SITE_CONFIG.githubUrl) {
      link.href = SITE_CONFIG.githubUrl;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.removeAttribute("aria-disabled");
    } else {
      link.hidden = true;
    }
  });

  const emailNote = document.getElementById("email-note");
  if (SITE_CONFIG.professionalEmail && emailNote) {
    emailNote.innerHTML = "";
    const emailLink = document.createElement("a");
    emailLink.href = `mailto:${SITE_CONFIG.professionalEmail}`;
    emailLink.textContent = SITE_CONFIG.professionalEmail;
    emailLink.className = "email-link";
    emailNote.append("Email: ", emailLink);
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  const roles = ["AI Engineering", "Applied AI Development", "AI Product Building", "AI Entrepreneurship"];
  const typed = document.getElementById("typed-role");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typed && !reduceMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = false;
    const type = () => {
      const current = roles[roleIndex];
      typed.textContent = current.slice(0, charIndex);
      if (!deleting && charIndex === current.length) {
        deleting = true;
        setTimeout(type, 1500);
        return;
      }
      if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
      charIndex += deleting ? -1 : 1;
      setTimeout(type, deleting ? 38 : 68);
    };
    setTimeout(type, 1800);
  }

  const roadmapButtons = [...document.querySelectorAll("[data-roadmap-year]")];
  const roadmapPanels = [...document.querySelectorAll("[data-roadmap-panel]")];
  const roadmapLabel = document.querySelector(".roadmap-active-label");
  const roadmapProgress = document.querySelector(".roadmap-progress");
  roadmapButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      const year = button.dataset.roadmapYear;
      roadmapButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      roadmapPanels.forEach(panel => {
        const active = panel.dataset.roadmapPanel === year;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      });
      if (roadmapLabel) roadmapLabel.textContent = `CURRENT FOCUS · ${year}`;
      if (roadmapProgress) roadmapProgress.textContent = `STAGE ${String(index + 1).padStart(2, "0")} / 04`;
    });
  });

  const revealTargets = document.querySelectorAll(".section-heading, .about-lead, .info-card, .skill-card, .project-card, .education-card, .roadmap-card, .survival-card, .journey-item, .topic-panel, .contact-card");
  revealTargets.forEach(element => element.classList.add("reveal"));
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(element => observer.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add("visible"));
  }
});