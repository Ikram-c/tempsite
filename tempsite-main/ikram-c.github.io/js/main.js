import {
  initTheme,
  initScrollProgressAndSpy,
  initCopyEmail
} from "./theme.js";
import { initTechDock } from "./tech-dock.js";
import { initDemosAndStage } from "./demos-stage.js";
import { initRepos } from "./repos.js";

async function loadSiteData() {
  const response = await fetch("./data/site-data.json");
  if (!response.ok) {
    throw new Error(`Failed to load site-data.json (${response.status})`);
  }
  return response.json();
}

async function bootstrap() {
  initTheme();
  initScrollProgressAndSpy();
  initCopyEmail();

  let repoController = null;

  try {
    const siteData = await loadSiteData();
    initDemosAndStage(siteData.demos || []);
    repoController = initRepos(
      siteData.repos || [],
      siteData.initialVisibleRepos || 6
    );
  } catch (err) {
    console.error("Portfolio data load error:", err);
    const repoEmpty = document.getElementById("repo-empty");
    if (repoEmpty) {
      repoEmpty.hidden = false;
      repoEmpty.textContent =
        "Serve over localhost or GitHub Pages (e.g. python3 -m http.server 8080) to load data/site-data.json.";
    }
  }

  initTechDock({
    onTechModeChange(enabled) {
      if (enabled && repoController) {
        repoController.setShowAll(true);
      }
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}