(() => {
  const params = new URLSearchParams(window.location.search);
  const toolbar = document.getElementById("preview-toolbar");
  if (!toolbar) return;

  const enabled = params.get("preview") === "1"
    || params.get("admin") === "1"
    || localStorage.getItem("nv-admin-preview") === "1";

  if (!enabled) return;
  localStorage.setItem("nv-admin-preview", "1");
  toolbar.classList.remove("hidden");

  const sampleFree = {
    tier: "free",
    createdAt: "2026-12-27T16:00:00.000Z",
    workStyle: { collaboration: "team", workType: "both", pace: "varied" },
    areas: [
      { id: "health", name: "Medisin og helsefag", average: 4.2, ratings: [4, 4, 5], ratingCount: 3, curiosityAverage: 4.3, curiosityRatings: [4, 5, 4], curiosityRatingCount: 3, likedAspects: [{ id: "help", count: 2 }] },
      { id: "it", name: "IT og informatikk", average: 3.8, ratings: [4, 3, 4], ratingCount: 3, curiosityAverage: 4.0, curiosityRatings: [4, 4, 4], curiosityRatingCount: 3, likedAspects: [{ id: "solve", count: 2 }] },
      { id: "science", name: "Naturvitenskap og miljø", average: 3.5, ratings: [3, 4, 3], ratingCount: 3, curiosityAverage: 3.7, curiosityRatings: [4, 3, 4], curiosityRatingCount: 3, likedAspects: [{ id: "investigate", count: 2 }] }
    ]
  };

  const samplePremium = {
    tier: "premium",
    createdAt: "2026-12-27T16:00:00.000Z",
    workStyle: { collaboration: "both", workType: "practical", pace: "varied" },
    areas: [
      { id: "health", name: "Medisin og helsefag", average: 4.4, ratings: [4, 4, 5, 5, 4], ratingCount: 5, curiosityAverage: 4.6, curiosityRatings: [5, 5, 4, 5, 4], curiosityRatingCount: 5, likedAspects: [{ id: "help", count: 3 }] },
      { id: "it", name: "IT og informatikk", average: 4.2, ratings: [4, 5, 4, 4, 4], ratingCount: 5, curiosityAverage: 4.4, curiosityRatings: [5, 4, 4, 5, 4], curiosityRatingCount: 5, likedAspects: [{ id: "solve", count: 3 }] },
      { id: "science", name: "Naturvitenskap og miljø", average: 4.0, ratings: [4, 4, 3, 4, 5], ratingCount: 5, curiosityAverage: 4.2, curiosityRatings: [4, 5, 4, 4, 4], curiosityRatingCount: 5, likedAspects: [{ id: "investigate", count: 3 }] },
      { id: "engineering", name: "Ingeniørfag og teknologi", average: 3.8, ratings: [4, 4, 3, 4, 4], ratingCount: 5, curiosityAverage: 4.0, curiosityRatings: [4, 4, 4, 4, 4], curiosityRatingCount: 5, likedAspects: [{ id: "solve", count: 2 }] },
      { id: "architecture", name: "Arkitektur og design", average: 3.6, ratings: [3, 4, 4, 3, 4], ratingCount: 5, curiosityAverage: 3.8, curiosityRatings: [4, 4, 3, 4, 4], curiosityRatingCount: 5, likedAspects: [{ id: "create", count: 2 }] }
    ]
  };

  function showAccountPreview() {
    window.NVApp.showView("account");
    document.getElementById("account-email").textContent = "Forhåndsvisning · ekte kontoopplysninger vises ikke";
    document.getElementById("saved-results").innerHTML = `
      <article class="saved-result-card">
        <div>
          <span class="saved-tier">Eksempel · Basic</span>
          <h2>Lagret resultat</h2>
          <p>Medisin og helsefag (4,2/5) · IT og informatikk (3,8/5) · Naturvitenskap og miljø (3,5/5)</p>
        </div>
        <div class="saved-result-actions">
          <button class="button button-outline" type="button">Vis resultat</button>
          <button class="button button-primary" type="button">Lag delingslenke</button>
          <button class="button button-quiet" type="button">Slett</button>
        </div>
      </article>`;
  }

  function showSharedPreview() {
    window.NVApp.showView("shared");
    document.getElementById("shared-status").textContent = "Eksempel på delt resultat · anonymisert";
    document.getElementById("shared-areas").innerHTML = sampleFree.areas.map((area, index) => `
      <article class="area-result-card">
        <span class="area-rank">${String(index + 1).padStart(2, "0")}</span>
        <div class="area-result-copy">
          <span class="area-result-label">Fagområde</span>
          <h3>${area.name}</h3>
          <p>Nysgjerrighet på å utforske mer: ${area.curiosityAverage.toFixed(1).replace(".", ",")} av 5.</p>
          <p>Eksempel på en anonymisert oppsummering.</p>
        </div>
        <div class="area-score"><strong>${area.average.toFixed(1).replace(".", ",")}</strong><span>interesse av 5</span></div>
      </article>`).join("");
    window.NVApp.renderJobMarket(sampleFree.areas, "shared-job-market-areas");
  }

  toolbar.addEventListener("click", (event) => {
    const action = event.target.closest("[data-preview-action]")?.dataset.previewAction;
    if (!action) return;

    if (action === "close") {
      toolbar.classList.add("hidden");
      localStorage.removeItem("nv-admin-preview");
      return;
    }
    if (action === "home") window.NVApp.showView("home");
    if (action === "about") window.NVApp.showView("about");
    if (action === "privacy") window.NVApp.showView("privacy");
    if (action === "test") window.NVApp.startPreviewTest();
    if (action === "free") {
      window.NVApp.renderResults(sampleFree);
      window.NVApp.showView("results");
    }
    if (action === "premium") {
      window.NVApp.renderResults(samplePremium);
      window.NVApp.showView("results");
    }
    if (action === "account") showAccountPreview();
    if (action === "shared") showSharedPreview();
  });

  const originalStartTest = window.NVApp.startPreviewTest;
  window.NVApp.startPreviewTest = function () {
    if (typeof originalStartTest === "function") originalStartTest();
  };
})();
