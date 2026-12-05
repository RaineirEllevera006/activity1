const projects = [
  {
    number: "01",
    title: "Personal Introduction",
    description: "A first HTML page introducing my name and personal details.",
    tech: ["HTML"],
    preview: "activity1.html",
  },
  {
    number: "02",
    title: "Favorites & Bucket List",
    description:
      "Ordered and unordered lists covering my interests and future goals.",
    tech: ["HTML"],
    preview: "activity2.html",
  },
  {
    number: "03",
    title: "Favorite Gallery",
    description:
      "A structured image table featuring cars, games, and aviation favorites.",
    tech: ["HTML", "Images"],
    preview: "activity3.html",
  },
  {
    number: "04",
    title: "Page Layout Structure",
    description:
      "A framed webpage layout with header, navigation, content, and footer sections.",
    tech: ["HTML", "CSS", "Frames"],
    preview: "activity4/index.html",
  },
  {
    number: "05",
    title: "JavaScript Alert",
    description:
      "An introductory JavaScript interaction using browser alert boxes.",
    tech: ["HTML", "JavaScript"],
    preview: "activity5.html",
  },
  {
    number: "06",
    title: "JavaScript Prompt",
    description: "User input handling with prompts and dynamic text display.",
    tech: ["HTML", "JavaScript"],
    preview: "activity6.html",
  },
  {
    number: "07",
    title: "Arithmetic Operations",
    description:
      "A calculator that performs basic arithmetic using two numeric inputs.",
    tech: ["HTML", "JavaScript"],
    preview: "activity7/activity7.html",
  },
  {
    number: "08",
    title: "JavaScript Loops",
    description:
      "For, while, and do-while loop demonstrations with custom output.",
    tech: ["HTML", "JavaScript"],
    preview: "activity8/activity8.html",
  },
  {
    number: "09",
    title: "Random Number Generator",
    description:
      "Generates random numbers from 1 to 100 with reset functionality.",
    tech: ["HTML", "JavaScript"],
    preview: "activity9/activity9.html",
  },
  {
    number: "10",
    title: "DOM Mouse Events",
    description:
      "Interactive mouse event counters for move, enter, and over events.",
    tech: ["HTML", "DOM", "CSS"],
    preview: "activity10/activity10.html",
  },
  {
    number: "11",
    title: "Random Name Picker",
    description: "A text-based array application that randomly selects a name.",
    tech: ["HTML", "CSS", "JavaScript"],
    preview: "activity11/activity11.html",
  },
  {
    number: "12",
    title: "API User Directory",
    description:
      "An asynchronous API integration that retrieves and displays remote users.",
    tech: ["JavaScript", "Fetch", "API"],
    preview: "activity12/index.html",
  },
  {
    number: "13",
    title: "Interactive Location Map",
    description:
      "A Leaflet and OpenStreetMap application for searching pinned locations.",
    tech: ["Leaflet", "Maps", "JavaScript"],
    preview: "activity13/index.html",
  },
];

const palette = [
  ["#dce8ff", "#1769ff"],
  ["#dfe5ea", "#111820"],
  ["#e8e1d6", "#a56c3f"],
  ["#dcebe5", "#17855d"],
  ["#e5e1ef", "#7254a8"],
  ["#ddebed", "#28828c"],
  ["#ece2df", "#b45c50"],
  ["#dfe6ef", "#3d63a5"],
  ["#e7e4d8", "#81764e"],
  ["#dfe7e5", "#466e66"],
  ["#e5e1ed", "#715b91"],
  ["#dae7f1", "#337da8"],
  ["#dce9de", "#4f875d"],
];

const grid = document.getElementById("projectGrid");
projects.forEach((project, index) => {
  const card = document.createElement("article");
  card.className = "project-card reveal";
  card.innerHTML = `
        <div class="project-preview" style="--preview-bg:${palette[index][0]};--preview-accent:${palette[index][1]}">
            <span class="preview-number">ACT / ${project.number}</span>
            <div class="preview-window">
                <div class="preview-window-bar"></div>
                <div class="preview-window-line"></div>
                <div class="preview-window-line short"></div>
            </div>
        </div>
        <div class="project-body">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="tech-tags">${project.tech.map((item) => `<span>${item}</span>`).join("")}</div>
            <button class="project-button" type="button" data-project="${index}">View project &nbsp;&nearr;</button>
        </div>`;
  grid.appendChild(card);
});

const modal = document.getElementById("projectModal");
const frame = document.getElementById("projectFrame");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
let lastFocused = null;

function openProject(index) {
  const project = projects[index];
  lastFocused = document.activeElement;
  modalTitle.textContent = project.title;
  modalMeta.textContent = `ACTIVITY ${project.number} / ${project.tech.join(" + ")}`;
  frame.src = project.preview;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  document.querySelector(".modal-close").focus();
}

function closeProject() {
  modal.hidden = true;
  frame.src = "about:blank";
  document.body.classList.remove("modal-open");
  if (lastFocused) lastFocused.focus();
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".project-button");
  if (button) openProject(Number(button.dataset.project));
});
document.querySelector(".modal-close").addEventListener("click", closeProject);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeProject();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeProject();
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 },
);
document
  .querySelectorAll(".reveal")
  .forEach((item) => revealObserver.observe(item));

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".nav-links a").forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`,
        );
      });
    });
  },
  { rootMargin: "-40% 0px -55%", threshold: 0 },
);
document
  .querySelectorAll("main section[id]")
  .forEach((section) => navObserver.observe(section));
window.addEventListener("scroll", () =>
  document
    .querySelector(".nav-wrap")
    .classList.toggle("scrolled", scrollY > 20),
);
