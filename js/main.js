const preloader = document.getElementById("preloader");
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const cursor = document.getElementById("cursor");
const cursorDot = document.getElementById("cursorDot");
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const scrollProgress = document.getElementById("scrollProgress");
const projectModal = document.getElementById("projectModal");
const heroPortrait = document.getElementById("heroPortrait");
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

const skills = [
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
  { name: "Redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
  { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
  { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
];

const projects = {
  "peak-pulse": {
    studio: "Peak Energy · peakenergy.asia · End to end",
    title: "Peak Pulse",
    summary: "Solar fleet monitoring platform for multi-country sites. I delivered this project end to end across the Django backend and React UI.",
    points: [
      "Built OEM adapters with Postman API checks and Django adapter code.",
      "Implemented Celery data acquisition jobs and site onboarding.",
      "Delivered Site Reports, KPI / Analytics checks, and cloud-ready feature work.",
    ],
    tags: ["Django", "React", "Celery", "OEM APIs"],
  },
  "open-meteo": {
    studio: "Peak Energy · Internal project",
    title: "Open-Meteo Weather",
    summary: "Internal Peak Energy weather project. I integrated the Open-Meteo forecast API for Peak Pulse site intelligence.",
    points: [
      "Integrated api.open-meteo.com for irradiation, temperature, and related site fields.",
      "Fed forecast data into Peak Pulse weather monitoring.",
    ],
    tags: ["Python", "REST API", "Weather data"],
  },
  kepco: {
    studio: "Peak Energy · Internal project",
    title: "KEPCO Downloader",
    summary: "Internal Peak Energy project for downloading KEPCO data used by the monitoring workflow.",
    points: [
      "Built the KEPCO downloader as an internal Peak Energy tool.",
      "Delivered data download flows used alongside Peak Pulse operations.",
    ],
    tags: ["Python", "Django", "Internal tool"],
  },
  zpm: {
    studio: "Netzary Infodynamics · End to end",
    title: "ZPM Project Management Tool",
    summary: "Django application for project and task management. I delivered this project end to end.",
    points: [
      "Built project and task flows with user role-based permissions.",
      "Added a task point system and approval workflows.",
      "Used Celery for task imports and Django Ninja APIs for application endpoints.",
    ],
    tags: ["Django", "Django Ninja", "Celery", "RBAC"],
  },
  mandala: {
    studio: "Netzary Infodynamics · End to end",
    title: "Mandala E-commerce Website",
    summary: "Online shopping platform delivered end to end, with catalog, cart, orders, and payments.",
    points: [
      "Built homepage, product catalog, shopping cart, and order management.",
      "Added a course page to the storefront experience.",
      "Integrated the Ziinaa payment gateway using Django Ninja APIs.",
    ],
    tags: ["Django", "Django Ninja", "Payments", "E-commerce"],
  },
  bigc: {
    studio: "Netzary Infodynamics · End to end",
    title: "BigC Tech E-commerce Platform",
    summary: "E-commerce solution delivered end to end, covering products, authentication, orders, inventory, and payments.",
    points: [
      "Implemented product management and user authentication.",
      "Built order processing and inventory management.",
      "Integrated a payment gateway with Django Ninja APIs.",
    ],
    tags: ["Django", "Django Ninja", "Inventory", "Payments"],
  },
  "al-ansari": {
    studio: "Netzary Infodynamics · Full project",
    title: "Al Ansari Brokerage Financial Project",
    summary: "Brokerage financial project at Netzary Infodynamics. I built this as a full project.",
    points: [
      "Delivered the Al Ansari brokerage financial project as a complete build.",
      "Implemented the application flows, backend work, and project delivery.",
    ],
    tags: ["Django", "Python", "Brokerage", "Financial"],
  },
  "fake-news": {
    studio: "JSpiders · Internship",
    title: "Fake News Detection",
    summary: "Machine learning project that classifies news as real or fake using Python and text data.",
    points: [
      "Trained a classifier on news text data.",
      "Evaluated the model with standard classification metrics.",
    ],
    tags: ["Python", "Machine Learning", "NLP"],
  },
};

function skillMarkup(skill) {
  return `<span class="logo-chip"><img src="${skill.icon}" alt="" /><span>${skill.name}</span></span>`;
}

document.getElementById("logoTrack").innerHTML = skills.map(skillMarkup).join("") + skills.map(skillMarkup).join("");
document.getElementById("logoGrid").innerHTML = skills
  .map((skill) => `<article class="logo-card"><img src="${skill.icon}" alt="${skill.name} logo" /><span>${skill.name}</span></article>`)
  .join("");

window.addEventListener("load", () => {
  window.setTimeout(() => {
    preloader.classList.add("is-done");
    document.querySelectorAll(".hero .reveal").forEach((el, index) => {
      window.setTimeout(() => el.classList.add("is-visible"), 120 * index);
    });
  }, 1500);
});

window.addEventListener("scroll", () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 24);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${(window.scrollY / Math.max(max, 1)) * 100}%`;
});

navToggle.addEventListener("click", () => nav.classList.toggle("is-open"));
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("is-open"));
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll(".section, .skill-card, .timeline-item, .project-card, .logo-card, .edu-grid article").forEach((el) => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

window.addEventListener("mousemove", (event) => {
  mouseX = event.clientX;
  mouseY = event.clientY;
  cursorDot.style.left = `${mouseX}px`;
  cursorDot.style.top = `${mouseY}px`;

  if (heroPortrait && window.innerWidth > 980) {
    const rect = heroPortrait.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    heroPortrait.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
  }
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.18;
  cursorY += (mouseY - cursorY) * 0.18;
  cursor.style.left = `${cursorX}px`;
  cursor.style.top = `${cursorY}px`;
  window.requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll("a, button, input, textarea").forEach((el) => {
  el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
  el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
});

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const dots = Array.from({ length: 48 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: Math.random() * 2 + 0.6,
  vx: (Math.random() - 0.5) * 0.35,
  vy: (Math.random() - 0.5) * 0.35,
  c: ["#f0b429", "#ff7a3d", "#2ec4b6", "#ff5d8f"][Math.floor(Math.random() * 4)],
}));

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach((dot) => {
    dot.x += dot.vx;
    dot.y += dot.vy;
    if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1;
    if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1;
    ctx.beginPath();
    ctx.fillStyle = dot.c;
    ctx.globalAlpha = 0.55;
    ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  window.requestAnimationFrame(drawParticles);
}
drawParticles();

function openProject(id) {
  const project = projects[id];
  if (!project) return;
  document.getElementById("modalStudio").textContent = project.studio;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalSummary").textContent = project.summary;
  document.getElementById("modalPoints").innerHTML = project.points.map((point) => `<li>${point}</li>`).join("");
  document.getElementById("modalTags").innerHTML = project.tags.map((tag) => `<li>${tag}</li>`).join("");
  projectModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProject() {
  projectModal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-project]").forEach((card) => {
  card.addEventListener("click", () => openProject(card.dataset.project));
});
document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeProject));
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProject();
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  window.location.href = `mailto:pullalacheruvuvenu@gmail.com?subject=${encodeURIComponent(`Portfolio inquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`)}`;
  formNote.hidden = false;
  formNote.textContent = "Your email app should open with the message ready to send.";
});
