function appliquerTheme(theme, bouton) {
  const estSombre = theme === "dark";
  document.documentElement.setAttribute("data-theme", theme);

  if (bouton) {
    bouton.setAttribute("aria-pressed", String(estSombre));
    bouton.textContent = estSombre ? "Thème clair" : "Thème sombre";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const boutonTheme = document.querySelector("#theme-toggle");
  const themeSauvegarde = localStorage.getItem("theme") || "light";
  appliquerTheme(themeSauvegarde, boutonTheme);

  if (boutonTheme) {
    boutonTheme.addEventListener("click", () => {
      const themeActuel =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "dark"
          : "light";
      const nouveauTheme = themeActuel === "dark" ? "light" : "dark";
      localStorage.setItem("theme", nouveauTheme);
      appliquerTheme(nouveauTheme, boutonTheme);
    });
  }

  if (typeof Chart === "undefined") {
    return;
  }

  const ctxInscriptions = document.querySelector("#graph-inscriptions");
  if (ctxInscriptions) {
    new Chart(ctxInscriptions, {
      type: "line",
      data: {
        labels: ["Sept.", "Oct.", "Nov.", "Déc."],
        datasets: [
          {
            label: "Inscriptions",
            data: [32, 45, 28, 19],
            borderColor: "#2563eb",
            backgroundColor: "rgba(37, 99, 235, 0.15)",
            fill: true,
            tension: 0.25,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });
  }

  const ctxFiliere = document.querySelector("#graph-filiere");
  if (ctxFiliere) {
    new Chart(ctxFiliere, {
      type: "doughnut",
      data: {
        labels: ["Informatique", "Mathématiques", "Physique", "Chimie"],
        datasets: [
          {
            label: "Répartition",
            data: [35, 25, 22, 18],
            backgroundColor: [
              "#2563eb",
              "#0ea5e9",
              "#10b981",
              "#f59e0b",
            ],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });
  }
});
