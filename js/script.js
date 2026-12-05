const $ = (selector) => document.querySelector(selector);

const loading = $("#loading");
const errorBox = $("#error");
const content = $("#portfolio-content");

async function loadPortfolio() {
  try {
    const response = await fetch("data/portfolio.json");
    if (!response.ok) throw new Error(`Portfolio data request failed: ${response.status}`);
    const data = await response.json();
    renderPortfolio(data);
    loading.hidden = true;
    content.hidden = false;
    setupInteractions(data);
  } catch (error) {
    console.error("Unable to load portfolio:", error);
    loading.hidden = true;
    errorBox.hidden = false;
  }
}

function renderPortfolio(data) {
  const person = data.personalInfo;
  $("#nav-name").textContent = person.name.toUpperCase();
  $("#hero-name").innerHTML = `${escapeHTML(person.name.split(" ")[0])}<br><span>${escapeHTML(person.name.split(" ").slice(1).join(" "))}.</span>`;
  $("#hero-role").textContent = person.role;
  $("#hero-tagline").textContent = person.tagline;
  $("#profile-image").src = person.profileImage;
  $("#profile-image").alt = `Illustrated profile image for ${person.name}`;
  $("#about-text").textContent = person.about;
  $("#goal-text").textContent = person.goal;
  $("#interest-list").innerHTML = person.interests.map(item => `<li>${escapeHTML(item)}</li>`).join("");

  $("#skills-list").innerHTML = data.skills.map((group, index) => `
    <article class="skill-card">
      <span class="skill-number">0${index + 1} / SKILL AREA</span>
      <h3>${escapeHTML(group.category)}</h3>
      <div class="skill-items">${group.items.map(item => `<span>${escapeHTML(item)}</span>`).join("")}</div>
    </article>`).join("");

  renderProjects(data.projects);

  $("#education-list").innerHTML = data.education.map(item => `
    <article class="education-item">
      <div class="education-date">${escapeHTML(item.dates)}</div>
      <div><h3>${escapeHTML(item.institution)}</h3><h4>${escapeHTML(item.program)}</h4><p>${escapeHTML(item.description)}</p></div>
    </article>`).join("");

  $("#email-link").href = `mailto:${person.email}`;
  $("#social-links").innerHTML = data.socialLinks.map(link =>
    `<a href="${safeURL(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.label)} ↗</a>`
  ).join("");
  $("#footer-name").textContent = data.footer.identity.toUpperCase();
  $("#footer-copy").textContent = `© ${new Date().getFullYear()} ${data.footer.identity}. ${data.footer.copyright}`;
  $("#project-count").textContent = `${String(data.projects.length).padStart(2, "0")} PROJECTS`;
}

function renderProjects(projects) {
  $("#projects-list").innerHTML = projects.map((project, index) => `
    <article class="project-card">
      <div class="project-image"><img src="${safeURL(project.image)}" alt="Illustration for ${escapeHTML(project.title)}" loading="lazy"></div>
      <div class="project-content">
        <div class="project-topline"><span>PROJECT 0${index + 1}</span><a class="project-arrow" href="${safeURL(project.link)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHTML(project.title)}">↗</a></div>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <div class="tech-list">${project.technologies.map(tech => `<span class="tech-tag">${escapeHTML(tech)}</span>`).join("")}</div>
      </div>
    </article>`).join("");
}

function setupInteractions(data) {
  // Feature 1: responsive mobile navigation
  const menuButton = $("#menu-toggle");
  const navLinks = $("#nav-links");
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));

  // Feature 2: dark / light theme toggle (saved for the current browser session)
  const themeButton = $("#theme-toggle");
  if (sessionStorage.getItem("portfolio-theme") === "dark") document.body.classList.add("dark");
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    sessionStorage.setItem("portfolio-theme", document.body.classList.contains("dark") ? "dark" : "light");
  });

  // Feature 3: project category filters generated from the JSON data
  const categories = [...new Set(data.projects.flatMap(project => project.technologies))];
  const filters = $("#project-filters");
  categories.forEach(category => {
    const button = document.createElement("button");
    button.className = "filter-button";
    button.dataset.filter = category;
    button.textContent = category;
    filters.appendChild(button);
  });
  filters.addEventListener("click", event => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    filters.querySelectorAll("button").forEach(item => item.classList.toggle("active", item === button));
    const selected = button.dataset.filter;
    const filtered = selected === "all" ? data.projects : data.projects.filter(project => project.technologies.includes(selected));
    renderProjects(filtered);
  });

  // Feature 4: back-to-top control
  const backTop = $("#back-top");
  window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 450), { passive: true });
  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Feature 5: highlight the navigation link for the section currently in view
  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.querySelectorAll("a[href^='#']").forEach(link => {
          link.classList.toggle("current", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => observer.observe(section));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}
function safeURL(value) {
  const url = String(value);
  return /^(https?:|mailto:)/i.test(url) ? escapeHTML(url) : "#";
}

loadPortfolio();
