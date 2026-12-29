(function () {
  const input = document.getElementById("docs-search");
  const resultsEl = document.getElementById("search-results");
  const menuBtn = document.getElementById("menu-toggle");
  const sidebar = document.getElementById("sidebar");

  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", function () {
      sidebar.classList.toggle("open");
    });
  }

  if (!input || !resultsEl) return;

  const base = input.dataset.base || "./";
  let indexData = null;

  async function loadIndex() {
    if (indexData) return indexData;
    try {
      const res = await fetch(base + "schemas/docs-index.json");
      const json = await res.json();
      indexData = json.pages || [];
    } catch {
      indexData = [];
    }
    return indexData;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  input.addEventListener("input", async function () {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      resultsEl.classList.remove("open");
      resultsEl.innerHTML = "";
      return;
    }
    const pages = await loadIndex();
    const matches = pages
      .filter(function (p) {
        return (
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.keywords || []).join(" ").toLowerCase().includes(q) ||
          (p.category || "").toLowerCase().includes(q)
        );
      })
      .slice(0, 10);

    if (!matches.length) {
      resultsEl.innerHTML = '<div class="search-item"><strong>No results found</strong><span>Try keywords like MCP, Bulk, Pricing, Instagram, Bluesky, or API.</span></div>';
    } else {
      resultsEl.innerHTML = matches
        .map(function (m) {
          return (
            '<a class="search-item" href="' +
            base +
            escapeHtml(m.path) +
            '">' +
            '<span class="search-cat">' +
            escapeHtml(m.category) +
            "</span>" +
            "<strong>" +
            escapeHtml(m.title) +
            "</strong>" +
            "<span>" +
            escapeHtml(m.description) +
            "</span>" +
            "</a>"
          );
        })
        .join("");
    }
    resultsEl.classList.add("open");
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".search-wrap")) {
      resultsEl.classList.remove("open");
    }
  });
})();
