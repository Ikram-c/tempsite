export function initRepos(repos = [], initialVisibleCount = 6) {
  const repoGrid = document.getElementById("repo-grid");
  const repoSearch = document.getElementById("repo-search");
  const repoCount = document.getElementById("repo-count");
  const repoEmpty = document.getElementById("repo-empty");
  const repoToggleBtn = document.getElementById("repo-toggle-btn");

  if (!repoGrid) {
    return { setShowAll: () => {} };
  }

  let showAllRepos = false;

  function renderRepos() {
    const query = repoSearch ? repoSearch.value.trim().toLowerCase() : "";
    const filtered = repos.filter((repo) => {
      if (!query) return true;
      const haystack = [
        repo.name,
        repo.summary,
        repo.techSpec,
        repo.lang,
        ...(repo.tags || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    repoGrid.innerHTML = "";
    const isSearching = query.length > 0;
    const limit =
      showAllRepos || isSearching ? filtered.length : initialVisibleCount;
    const displayed = filtered.slice(0, limit);

    displayed.forEach((repo) => {
      const link = document.createElement("a");
      link.className = "repo-card";
      link.href = repo.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const topWrap = document.createElement("div");
      const topRow = document.createElement("div");
      topRow.className = "repo-top";

      const titleEl = document.createElement("span");
      titleEl.className = "repo-name";
      titleEl.textContent = repo.name;

      const extEl = document.createElement("span");
      extEl.className = "repo-ext mono";
      extEl.innerHTML = "&nearr;";

      topRow.appendChild(titleEl);
      topRow.appendChild(extEl);

      const descEl = document.createElement("p");
      descEl.className = "repo-summary";
      descEl.textContent = repo.summary;

      const techEl = document.createElement("div");
      techEl.className = "repo-tech-note tech-only mono";
      techEl.textContent = `Spec: ${repo.techSpec}`;

      topWrap.appendChild(topRow);
      topWrap.appendChild(descEl);
      topWrap.appendChild(techEl);

      const footerRow = document.createElement("div");
      footerRow.className = "repo-footer mono";

      const tagsWrap = document.createElement("div");
      tagsWrap.className = "repo-tags";

      if (repo.lang) {
        const langBadge = document.createElement("span");
        langBadge.className = "repo-tag";
        langBadge.textContent = repo.lang;
        tagsWrap.appendChild(langBadge);
      }

      (repo.tags || []).forEach((tag) => {
        const badge = document.createElement("span");
        badge.className = "repo-tag";
        badge.textContent = tag;
        tagsWrap.appendChild(badge);
      });

      const updatedEl = document.createElement("span");
      updatedEl.className = "repo-updated";
      updatedEl.textContent = repo.updated || "";

      footerRow.appendChild(tagsWrap);
      footerRow.appendChild(updatedEl);

      link.appendChild(topWrap);
      link.appendChild(footerRow);
      repoGrid.appendChild(link);
    });

    if (repoEmpty) {
      repoEmpty.hidden = filtered.length > 0;
    }

    if (repoCount) {
      repoCount.textContent = `Showing ${displayed.length} of ${filtered.length}`;
    }

    if (repoToggleBtn) {
      if (isSearching || filtered.length <= initialVisibleCount) {
        repoToggleBtn.hidden = true;
      } else {
        repoToggleBtn.hidden = false;
        repoToggleBtn.textContent = showAllRepos
          ? `Show Top ${initialVisibleCount} Repositories`
          : `Show All ${filtered.length} Repositories`;
      }
    }
  }

  if (repoSearch) {
    repoSearch.addEventListener("input", renderRepos);
  }

  if (repoToggleBtn) {
    repoToggleBtn.addEventListener("click", () => {
      showAllRepos = !showAllRepos;
      renderRepos();
    });
  }

  renderRepos();

  return {
    setShowAll(expanded) {
      if (expanded && !showAllRepos) {
        showAllRepos = true;
        renderRepos();
      }
    }
  };
}