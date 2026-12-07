const projects = [
  {
    number: "01",
    title: "Personal Introduction",
    description: "A first HTML page introducing my name and personal details.",
    tech: ["HTML"],
    preview: "projects/activity1.html",
  },
  {
    number: "02",
    title: "Favorites & Bucket List",
    description:
      "Ordered and unordered lists covering my interests and future goals.",
    tech: ["HTML"],
    preview: "projects/activity2.html",
  },
  {
    number: "03",
    title: "Favorite Gallery",
    description:
      "A structured image table featuring cars, games, and aviation favorites.",
    tech: ["HTML", "Images"],
    preview: "projects/activity3.html",
  },
  {
    number: "04",
    title: "Page Layout Structure",
    description:
      "A framed webpage layout with header, navigation, content, and footer sections.",
    tech: ["HTML", "CSS", "Frames"],
    preview: "projects/activity4/index.html",
  },
  {
    number: "05",
    title: "JavaScript Alert",
    description:
      "An introductory JavaScript interaction using browser alert boxes.",
    tech: ["HTML", "JavaScript"],
    preview: "projects/activity5.html",
  },
  {
    number: "06",
    title: "JavaScript Prompt",
    description: "User input handling with prompts and dynamic text display.",
    tech: ["HTML", "JavaScript"],
    preview: "projects/activity6.html",
  },
  {
    number: "07",
    title: "Arithmetic Operations",
    description:
      "A calculator that performs basic arithmetic using two numeric inputs.",
    tech: ["HTML", "JavaScript"],
    preview: "projects/activity7/activity7.html",
  },
  {
    number: "08",
    title: "JavaScript Loops",
    description:
      "For, while, and do-while loop demonstrations with custom output.",
    tech: ["HTML", "JavaScript"],
    preview: "projects/activity8/activity8.html",
  },
  {
    number: "09",
    title: "Random Number Generator",
    description:
      "Generates random numbers from 1 to 100 with reset functionality.",
    tech: ["HTML", "JavaScript"],
    preview: "projects/activity9/activity9.html",
  },
  {
    number: "10",
    title: "DOM Mouse Events",
    description:
      "Interactive mouse event counters for move, enter, and over events.",
    tech: ["HTML", "DOM", "CSS"],
    preview: "projects/activity10/activity10.html",
  },
  {
    number: "11",
    title: "Random Name Picker",
    description: "A text-based array application that randomly selects a name.",
    tech: ["HTML", "CSS", "JavaScript"],
    preview: "projects/activity11/activity11.html",
  },
  {
    number: "12",
    title: "API User Directory",
    description:
      "An asynchronous API integration that retrieves and displays remote users.",
    tech: ["JavaScript", "Fetch", "API"],
    preview: "projects/activity12/index.html",
  },
  {
    number: "13",
    title: "Interactive Location Map",
    description:
      "A Leaflet and OpenStreetMap application for searching pinned locations.",
    tech: ["Leaflet", "Maps", "JavaScript"],
    preview: "projects/activity13/index.html",
  },
];

const grid = document.getElementById("projectGrid");
if (grid) projects.forEach((project, index) => {
  const card = document.createElement("article");
  card.className = "project-card reveal";
  card.innerHTML = `
        <div class="project-preview">
            <img src="images/sc${Number(project.number)}.png" alt="Activity ${project.number} screenshot" loading="lazy">
            <span class="preview-number">ACT / ${project.number}</span>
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
  if (!modal || !frame || !modalTitle || !modalMeta) return;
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
  if (!modal) return;
  modal.hidden = true;
  frame.src = "about:blank";
  document.body.classList.remove("modal-open");
  if (lastFocused) lastFocused.focus();
}

if (grid) grid.addEventListener("click", (event) => {
  const button = event.target.closest(".project-button");
  if (button) openProject(Number(button.dataset.project));
});
const modalClose = document.querySelector(".modal-close");
if (modalClose) modalClose.addEventListener("click", closeProject);
if (modal) modal.addEventListener("click", (event) => {
  if (event.target === modal) closeProject();
});
document.addEventListener("keydown", (event) => {
  if (modal && event.key === "Escape" && !modal.hidden) closeProject();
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

document.querySelectorAll(".nav-links a").forEach((link) => {
  const linkFile = link.getAttribute("href");
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  link.classList.toggle(
    "active",
    linkFile === currentFile,
  );
});
window.addEventListener("scroll", () =>
  document
    .querySelector(".nav-wrap")
    .classList.toggle("scrolled", scrollY > 20),
);

const activity13Map = document.getElementById("activity13Map");
if (activity13Map) {
  const fitMapFrame = () => {
    const mapDocument = activity13Map.contentDocument;
    const mapElement = mapDocument && mapDocument.getElementById("mymap");
    if (mapElement) {
      activity13Map.height = String(mapElement.offsetHeight);
    }
  };
  activity13Map.addEventListener("load", fitMapFrame);
  window.addEventListener("resize", fitMapFrame);
  fitMapFrame();
}
