import { showToast } from "./theme.js";

export function initTechDock({ onTechModeChange } = {}) {
  const root = document.documentElement;
  const techDock = document.getElementById("tech-dock");
  const techDockTab = document.getElementById("tech-dock-tab");
  const techDockHide = document.getElementById("tech-dock-hide");
  const techSwitch = document.getElementById("tech-mode-switch");
  const techSwitchLabel = document.getElementById("tech-switch-label");

  if (!techDock || !techDockTab || !techSwitch) return;

  function setDockOpen(isOpen) {
    techDock.setAttribute("data-dock-open", isOpen ? "true" : "false");
    techDockTab.setAttribute("aria-expanded", isOpen ? "true" : "false");
  }

  techDockTab.addEventListener("click", () => {
    const currentlyOpen = techDock.getAttribute("data-dock-open") === "true";
    setDockOpen(!currentlyOpen);
  });

  if (techDockHide) {
    techDockHide.addEventListener("click", () => {
      setDockOpen(false);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && techDock.getAttribute("data-dock-open") === "true") {
      setDockOpen(false);
      techDockTab.focus();
    }
  });

  function applyTechMode(enabled, announce) {
    let anchorEl = null;
    let anchorTop = 0;
    const candidates = document.querySelectorAll(
      ".section, .demo-card, .repo-card, .highlight-card"
    );

    for (let i = 0; i < candidates.length; i += 1) {
      const rect = candidates[i].getBoundingClientRect();
      if (rect.bottom > 70) {
        anchorEl = candidates[i];
        anchorTop = rect.top;
        break;
      }
    }

    root.setAttribute("data-tech", enabled ? "on" : "off");
    techSwitch.setAttribute("aria-checked", enabled ? "true" : "false");
    if (techSwitchLabel) {
      techSwitchLabel.textContent = enabled ? "Tech Info: On" : "Tech Info: Off";
    }

    /* Re-query dynamically so rendered demo drawers are included */
    document.querySelectorAll("[data-tech-drawer]").forEach((drawer) => {
      drawer.open = enabled;
    });

    if (typeof onTechModeChange === "function") {
      onTechModeChange(enabled);
    }

    if (anchorEl) {
      const newTop = anchorEl.getBoundingClientRect().top;
      window.scrollBy(0, newTop - anchorTop);
    }

    if (announce) {
      showToast(
        enabled
          ? "Technical info shown across site"
          : "Switched to concise plain-English view"
      );
    }
  }

  const savedTech = localStorage.getItem("portfolio-tech-mode") === "on";
  applyTechMode(savedTech, false);

  techSwitch.addEventListener("click", () => {
    const nextState = root.getAttribute("data-tech") !== "on";
    localStorage.setItem("portfolio-tech-mode", nextState ? "on" : "off");
    applyTechMode(nextState, true);
  });
}