let toastTimer = null;

export function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2000);
}

export function initTheme() {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-btn");
  if (!themeBtn) return;

  const savedTheme = localStorage.getItem("portfolio-theme");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  function applyTheme(mode) {
    root.setAttribute("data-theme", mode);
    themeBtn.textContent = mode === "dark" ? "Light" : "Dark";
  }

  applyTheme(savedTheme || (systemDark ? "dark" : "light"));

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", next);
    applyTheme(next);
  });
}

export function initScrollProgressAndSpy() {
  const progressBar = document.getElementById("scroll-progress");
  const navLinks = document.querySelectorAll("[data-nav]");
  const sections = document.querySelectorAll("[data-section]");

  if (progressBar) {
    window.addEventListener(
      "scroll",
      () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      },
      { passive: true }
    );
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-section");
            navLinks.forEach((link) => {
              link.setAttribute(
                "aria-current",
                link.getAttribute("data-nav") === id ? "true" : "false"
              );
            });
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    sections.forEach((sec) => spy.observe(sec));
  }
}

export function initCopyEmail() {
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const email = btn.getAttribute("data-copy-email");
      if (email && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          showToast(`Copied ${email}`);
        });
      }
    });
  });
}