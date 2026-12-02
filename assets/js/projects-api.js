
(function () {
  "use strict";

  const API_URL = "https://ojijo-portfolio-api.onrender.com/api/projects/";

  async function loadPortfolioProjects() {
    const container = document.querySelector(
      "#portfolio .isotope-container"
    );

    if (!container) return;

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`API returned HTTP ${response.status}`);
      }

      const projects = await response.json();

      if (!Array.isArray(projects)) {
        throw new Error("Invalid projects API response.");
      }

      if (projects.length === 0) return;

      const existingImages = {
        "Career Intelligence": "assets/img/portfolio/portfolio-4.webp",
        "Personal Portfolio Website": "assets/img/portfolio/portfolio-2.webp"
      };

      container.innerHTML = projects.map(project => {
        const image = project.image_url ||
          existingImages[project.title] ||
          "assets/img/portfolio/portfolio-4.webp";

        const category = project.category === "mobile"
          ? "mobile"
          : "web";

        const filterClass = category === "mobile"
          ? "filter-mobile"
          : "filter-digital";

        const categoryLabel = category === "mobile"
          ? "Mobile Applications"
          : "Web Development";

        const technologies = (project.technologies || "")
          .split(",")
          .map(item => item.trim())
          .filter(Boolean);

        const tags = technologies.map(technology =>
          `<span class="tag">${escapeHTML(technology)}</span>`
        ).join("");

        const projectLink =
          project.project_url || project.github_url || "#contact";

        return `
          <div class="col-lg-4 col-md-6 portfolio-item isotope-item ${filterClass}">
            <div class="portfolio-card">
              <div class="portfolio-image-container">
                <img
                  src="${escapeHTML(image)}"
                  alt="${escapeHTML(project.title)}"
                  class="img-fluid"
                  loading="lazy"
                >

                <div class="portfolio-overlay">
                  <div class="portfolio-info">
                    <span class="project-category">${categoryLabel}</span>
                    <h4>${escapeHTML(project.title)}</h4>
                  </div>

                  <div class="portfolio-actions">
                    <a
                      href="${escapeHTML(image)}"
                      class="glightbox portfolio-link"
                      aria-label="View ${escapeHTML(project.title)} image"
                    >
                      <i class="bi bi-plus-lg"></i>
                    </a>

                    <a
                      href="${escapeHTML(projectLink)}"
                      class="portfolio-details"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View ${escapeHTML(project.title)} project"
                    >
                      <i class="bi bi-arrow-right"></i>
                    </a>
                  </div>
                </div>
              </div>

              <div class="portfolio-meta">
                <div class="project-tags">${tags}</div>
                <div class="project-year">
                  ${project.is_featured ? "Featured Project" : "Portfolio Project"}
                </div>
              </div>
            </div>
          </div>
        `;
      }).join("");

      // Refresh the existing Isotope instance.
      const isotopeInstance = window.Isotope &&
        window.Isotope.data(container);

      if (isotopeInstance) {
        isotopeInstance.reloadItems();
        isotopeInstance.arrange();
      }

      // Initialize lightboxes for the new project cards.
      if (window.GLightbox) {
        window.GLightbox({
          selector: "#portfolio .glightbox"
        });
      }

    } catch (error) {
      console.error("Could not load portfolio projects:", error);
    }
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  document.addEventListener("DOMContentLoaded", loadPortfolioProjects);
})();

