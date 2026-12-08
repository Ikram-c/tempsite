const menuButton = document.getElementById("menu-button");
const siteNav = document.getElementById("site-nav");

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
  });

  siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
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
