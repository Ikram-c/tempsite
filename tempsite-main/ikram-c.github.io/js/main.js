const menuButton = document.getElementById("menu-button");
const siteNav = document.getElementById("site-nav");
const menuLinks = siteNav ? [...siteNav.querySelectorAll("a")] : [];

function closeMenu() {
  if (!menuButton || !siteNav) return;
  menuButton.setAttribute("aria-expanded", "false");
  siteNav.classList.remove("is-open");
  menuButton.querySelector(".menu-mark").textContent = "+";
  document.body.style.overflow = "";
}

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const willOpen = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(willOpen));
    siteNav.classList.toggle("is-open", willOpen);
    menuButton.querySelector(".menu-mark").textContent = willOpen ? "×" : "+";
    document.body.style.overflow = willOpen ? "hidden" : "";
    if (willOpen) menuLinks[0]?.focus();
  });

  menuLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }
  });
  window.matchMedia("(min-width: 901px)").addEventListener("change", closeMenu);
}

const sections = [...document.querySelectorAll("main section[id]")];
if ("IntersectionObserver" in window && sections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;

      menuLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${visible.target.id}`;
        if (isCurrent) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25] },
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

document.querySelectorAll("[data-copy-email]").forEach((button) => {
  button.addEventListener("click", async () => {
    const email = button.getAttribute("data-copy-email");
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      const toast = document.getElementById("toast");
      if (!toast) return;
      toast.textContent = `Copied ${email}`;
      toast.classList.add("is-visible");
      window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
});
