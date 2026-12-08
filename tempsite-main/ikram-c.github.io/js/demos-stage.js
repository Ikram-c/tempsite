function createDemoCard(demo, openStageCallback) {
  const card = document.createElement("article");
  card.className = "demo-card";
  card.setAttribute("data-category", demo.category);
  card.setAttribute("data-title", demo.title);
  card.setAttribute("data-external-url", demo.externalUrl);
  card.setAttribute("data-flutter-url", demo.flutterUrl || "");

  const mainRow = document.createElement("div");
  mainRow.className = "demo-main";

  const infoCol = document.createElement("div");
  infoCol.className = "demo-info";

  const metaRow = document.createElement("div");
  metaRow.className = "demo-meta-row mono";

  const tagSpan = document.createElement("span");
  tagSpan.className = "demo-tag";
  tagSpan.textContent = demo.tag;

  const badgeSpan = document.createElement("span");
  badgeSpan.className = "runtime-badge";
  badgeSpan.textContent = demo.badge || "Live Demo";

  metaRow.appendChild(tagSpan);
  metaRow.appendChild(badgeSpan);

  const nameSpan = document.createElement("span");
  nameSpan.className = "demo-name";
  nameSpan.textContent = demo.title;

  const descSpan = document.createElement("span");
  descSpan.className = "demo-desc";
  descSpan.textContent = demo.description;

  infoCol.appendChild(metaRow);
  infoCol.appendChild(nameSpan);
  infoCol.appendChild(descSpan);

  const actionsCol = document.createElement("div");
  actionsCol.className = "demo-actions mono";

  const previewBtn = document.createElement("button");
  previewBtn.className = "stage-btn";
  previewBtn.type = "button";
  previewBtn.textContent = "Preview";
  previewBtn.addEventListener("click", () => openStageCallback(demo));

  const launchLink = document.createElement("a");
  launchLink.className = "launch-btn";
  launchLink.href = demo.externalUrl;
  launchLink.target = "_blank";
  launchLink.rel = "noopener noreferrer";
  launchLink.innerHTML = "Open App &nearr;";

  actionsCol.appendChild(previewBtn);
  actionsCol.appendChild(launchLink);

  mainRow.appendChild(infoCol);
  mainRow.appendChild(actionsCol);

  /* Expandable Spec Drawer (auto-toggled by Technical Mode) */
  const drawer = document.createElement("details");
  drawer.className = "spec-drawer";
  drawer.setAttribute("data-tech-drawer", "");
  if (document.documentElement.getAttribute("data-tech") === "on") {
    drawer.open = true;
  }

  const summary = document.createElement("summary");
  summary.className = "spec-summary mono";

  const sumLabel = document.createElement("span");
  sumLabel.textContent = "Technical summary & repo";

  const sumState = document.createElement("span");
  sumState.className = "spec-state";

  summary.appendChild(sumLabel);
  summary.appendChild(sumState);

  const specGrid = document.createElement("div");
  specGrid.className = "spec-grid";

  const solvesCol = document.createElement("div");
  const solvesLabel = document.createElement("span");
  solvesLabel.className = "spec-label mono";
  solvesLabel.textContent = "What It Solves";
  const solvesText = document.createElement("span");
  solvesText.textContent = demo.solves;
  solvesCol.appendChild(solvesLabel);
  solvesCol.appendChild(solvesText);

  const hoodCol = document.createElement("div");
  const hoodLabel = document.createElement("span");
  hoodLabel.className = "spec-label mono";
  hoodLabel.textContent = "Under the Hood";
  const hoodText = document.createElement("span");
  hoodText.textContent = `${demo.underTheHood} (`;

  const repoAnchor = document.createElement("a");
  repoAnchor.href = demo.repoUrl;
  repoAnchor.target = "_blank";
  repoAnchor.rel = "noopener noreferrer";
  repoAnchor.style.textDecoration = "underline";
  repoAnchor.innerHTML = "GitHub Repo &nearr;";

  const closeParen = document.createTextNode(").");
  hoodCol.appendChild(hoodLabel);
  hoodCol.appendChild(hoodText);
  hoodCol.appendChild(repoAnchor);
  hoodCol.appendChild(closeParen);

  specGrid.appendChild(solvesCol);
  specGrid.appendChild(hoodCol);

  drawer.appendChild(summary);
  drawer.appendChild(specGrid);

  card.appendChild(mainRow);
  card.appendChild(drawer);

  return card;
}

export function initDemosAndStage(demos = []) {
  const demoListEl = document.getElementById("demo-list");
  const demoCountEl = document.getElementById("demo-count");
  const filterChips = document.querySelectorAll("[data-filter]");

  const stage = document.getElementById("flutter-stage");
  const stageTitle = document.getElementById("stage-title");
  const stageHost = document.getElementById("flutter-host");
  const stageExtLink = document.getElementById("stage-ext-link");
  const stageClose = document.getElementById("stage-close");
  const vpButtons = document.querySelectorAll("[data-vp]");

  if (!demoListEl) return;

  function mountFlutterApp(assetBaseUrl, bootstrapUrl) {
    if (!stageHost) return;
    stageHost.innerHTML = "";

    if (window._flutter && window._flutter.loader && bootstrapUrl) {
      window._flutter.loader.load({
        config: { hostElement: stageHost, assetBase: assetBaseUrl }
      });
      return;
    }

    const frame = document.createElement("iframe");
    frame.src = assetBaseUrl;
    frame.title = "Embedded Flutter Web Application";
    frame.loading = "lazy";
    frame.allow = "clipboard-write; fullscreen";
    stageHost.appendChild(frame);
  }

  window.mountFlutterApp = mountFlutterApp;

  function openStageForDemo(demo) {
    if (!stage || !stageHost) return;
    const hasFlutter = Boolean(demo.flutterUrl);

    if (stageTitle) {
      stageTitle.textContent = `${demo.title} — ${hasFlutter ? "Flutter Web" : "App Preview"}`;
    }
    if (stageExtLink) {
      stageExtLink.href = hasFlutter ? demo.flutterUrl : demo.externalUrl;
    }

    stage.hidden = false;
    stageHost.innerHTML = "";

    if (hasFlutter) {
      mountFlutterApp(demo.flutterUrl);
    } else {
      const fallback = document.createElement("div");
      fallback.className = "stage-fallback";

      const heading = document.createElement("strong");
      heading.textContent = `${demo.title} runs in Google AI Studio`;

      const note = document.createElement("span");
      note.textContent =
        "Google AI Studio opens in its own tab for session security. Tap below to launch the interactive build, or set flutterUrl in data/site-data.json to mount a self-hosted Flutter Web build inline here.";

      const action = document.createElement("a");
      action.className = "launch-btn mono";
      action.href = demo.externalUrl;
      action.target = "_blank";
      action.rel = "noopener noreferrer";
      action.innerHTML = `Open ${demo.title} in New Tab &nearr;`;

      fallback.appendChild(heading);
      fallback.appendChild(note);
      fallback.appendChild(action);
      stageHost.appendChild(fallback);
    }

    stage.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  demoListEl.innerHTML = "";
  const renderedCards = demos.map((demo) => {
    const cardEl = createDemoCard(demo, openStageForDemo);
    demoListEl.appendChild(cardEl);
    return cardEl;
  });

  if (demoCountEl) {
    demoCountEl.textContent = `Showing ${renderedCards.length} of ${renderedCards.length}`;
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const target = chip.getAttribute("data-filter");
      let visible = 0;

      filterChips.forEach((c) => {
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });

      renderedCards.forEach((card) => {
        const match = target === "all" || card.getAttribute("data-category") === target;
        card.hidden = !match;
        if (match) visible += 1;
      });

      if (demoCountEl) {
        demoCountEl.textContent = `Showing ${visible} of ${renderedCards.length}`;
      }
    });
  });

  vpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-vp");
      if (stageHost && mode) {
        stageHost.setAttribute("data-viewport", mode);
      }
      vpButtons.forEach((b) => {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
    });
  });

  if (stageClose && stage && stageHost) {
    stageClose.addEventListener("click", () => {
      stage.hidden = true;
      stageHost.innerHTML = "";
    });
  }
}