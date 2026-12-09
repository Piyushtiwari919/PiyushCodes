const menuToggle = document.querySelector("#mobile-menu");
const navLinks = document.querySelector(".location-div");

function closeMobileMenu() {
  if (!menuToggle || !navLinks) return;
  menuToggle.classList.remove("is-active");
  navLinks.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.classList.toggle("is-active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".location-div a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });
}

// Highlight active section in navbar on scroll (index.html only)
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll('.location-div a[href^="#"]');

if (sections.length && navAnchors.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((anchor) => {
            anchor.classList.toggle(
              "active",
              anchor.getAttribute("href") === `#${id}`,
            );
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );

  sections.forEach((section) => observer.observe(section));
}

// One-click Copy Email button
const copyEmailBtn = document.querySelector("#copy-email-btn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    const label = copyEmailBtn.querySelector("span");
    try {
      await navigator.clipboard.writeText(email);
      if (label) label.textContent = "Copied!";
      setTimeout(() => {
        if (label) label.textContent = "Copy Email";
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}
