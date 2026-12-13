// The JavaScript is intentionally small. Most of the site can be edited in HTML.

document.documentElement.classList.add("js");

// Keep the copyright year current.
const yearNode = document.querySelector("#current-year");
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

// Highlight the navigation item for the section currently in view.
const sectionLinks = Array.from(
  document.querySelectorAll('[data-section-link][href^="#"]')
);

if (sectionLinks.length > 0 && "IntersectionObserver" in window) {
  const sections = sectionLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActiveLink = (id) => {
    sectionLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleSections[0]) {
        setActiveLink(visibleSections[0].target.id);
      }
    },
    {
      rootMargin: "-25% 0px -60% 0px",
      threshold: [0, 0.2, 0.5, 1],
    }
  );

  sections.forEach((section) => observer.observe(section));
}
