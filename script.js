// ================================================================
// STUDENT & VIBE CODER EDITORIAL PORTFOLIO SCRIPT
// ================================================================

const FALLBACK_DATA = {
  name: "Sambit Sourav",
  role: ["Full Stack Developer", "Vibe Coder", "Web Engineer", "Problem Solver"],
  bio: "I build clean, fast, and thoughtful web experiences — combining web fundamentals with vibe coding to turn ideas into real products.",
  about: {
    description:
      "I'm Sambit Sourav, a student and web developer from India with a deep interest in building things that live on the internet. I enjoy the full journey — from designing the structure of a page to vibe coding rapid prototypes and deploying them live. Currently leveling up my skills one project at a time.",
    image: "profile.jpg",
    stats: [
      { label: "Projects Built", value: "4+" },
      { label: "Technologies", value: "8+" },
      { label: "Cups of Coffee", value: "∞" }
    ]
  },
  skills: [
    { category: "Languages", items: ["HTML", "CSS", "JavaScript", "Python"] },
    { category: "Frameworks & Libraries", items: ["React", "Node.js", "Express"] },
    { category: "Tools & Workflow", items: ["Git", "GitHub", "VS Code", "Figma", "Vibe Coding (AI Dev)"] }
  ],
  projects: [
    {
      title: "Swami Omkarananda Website",
      description:
        "Full-stack ashram visitor & admin platform featuring spiritual content, media gallery, course/batch seat booking with transactional locking, Razorpay payments, and donation schemes.",
      tags: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Vanilla JS", "Razorpay", "JWT / RBAC"],
      github: "https://github.com/sambitsauravji-cmd/swami_omkaranand",
      live: "https://swamiji-demo.vercel.app"
    },
    {
      title: "AetherCast",
      description:
        "Next-gen atmospheric weather intelligence web application featuring 60 FPS particle simulations, 36-hour & 7-day forecasts, live city clocks, and full Air Quality Index telemetry.",
      tags: ["JavaScript", "HTML5 Canvas", "CSS3 Glassmorphism", "REST API", "Open-Meteo"],
      github: "https://github.com/sambitsauravji-cmd/weather-app-project",
      live: "https://sambitsauravji-cmd.github.io/weather-app-project/"
    },
    {
      title: "Portfolio v1",
      description:
        "My first portfolio website — built to learn HTML & CSS fundamentals. Replaced by this version.",
      tags: ["HTML", "CSS"],
      github: "https://github.com/sambitsauravji-cmd/portfolio",
      live: "./v1/"
    }
  ],
  journal: [
    {
      tag: "VIBE CODING",
      date: "Note 01",
      title: "Blending Fundamentals with Vibe Coding",
      excerpt:
        "How understanding HTML, CSS, and JS fundamentals helps me steer AI tools faster and build cleaner real-world products.",
      body: [
        "Vibe coding lets me move from an idea in my head to a working UI in minutes instead of days.",
        "Because I also practice core HTML, CSS, JavaScript, and React fundamentals, I can review, debug, and refine the generated code properly before shipping."
      ]
    },
    {
      tag: "CANVAS & APIs",
      date: "Note 02",
      title: "Building AetherCast with HTML5 Canvas & Open-Meteo",
      excerpt:
        "Combining 60 FPS particle simulations with 36-hour & 7-day forecasts, live city clocks, and AQI data in vanilla JavaScript.",
      body: [
        "In AetherCast, the challenge was keeping the 60 FPS atmospheric canvas animations smooth while fetching forecast and Air Quality Index telemetry from the Open-Meteo REST API.",
        "Keeping the render loop lightweight and separating API calls from UI updates helped keep the experience fast."
      ]
    },
    {
      tag: "LEARNING",
      date: "Note 03",
      title: "Leveling Up One Project at a Time",
      excerpt:
        "Enjoying the complete journey — from structuring a page in Figma and VS Code to pushing on GitHub and deploying live.",
      body: [
        "Each project teaches something new — whether it's canvas animations in AetherCast, full-stack booking and payments in Swami Omkarananda Website, or building apps with React, Node.js, and Express.",
        "I'm constantly exploring new tools while strengthening my core JavaScript and Python skills."
      ]
    }
  ],
  contact: {
    intro:
      "I'm currently open to new opportunities and collaborations. Whether it's a project, a question, or just a hello — my inbox is open.",
    email: "sambitsauravji@gmail.com",
    socials: [
      { label: "GitHub", url: "https://github.com/sambitsauravji-cmd/portfolio", icon: "GH" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/sambit-sourav-0107b02b5/", icon: "LI" },
      { label: "Twitter", url: "https://x.com/SambitSourav11", icon: "X" }
    ]
  },
  footer: "Designed & Built by Sambit Sourav"
};

let activeSkillFilter = "All";

async function loadPortfolioData() {
  try {
    const res = await fetch("data.json");
    if (!res.ok) throw new Error("Failed fetch");
    return await res.json();
  } catch {
    return FALLBACK_DATA;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const data = await loadPortfolioData();

  renderHero(data);
  renderProjects(data.projects || FALLBACK_DATA.projects);
  renderAboutAndSkills(data.about || FALLBACK_DATA.about, data.skills || FALLBACK_DATA.skills);
  renderJournal(data.journal || FALLBACK_DATA.journal);
  renderContact(data.contact || FALLBACK_DATA.contact);
  renderFooter(data.footer);

  initTypewriter(data.role || FALLBACK_DATA.role);
  initLiveClock();
  initScrollHeaderAndProgress();
  initFullscreenMenu();
  initProcessSlider();
  initCopyButtons(data.contact?.email || "sambitsauravji@gmail.com");
  initContactForm(data.contact?.email || "sambitsauravji@gmail.com");
  initModal();
  initRevealObserver();
  initKingCard3D();
});

function renderHero(data) {
  const bioEl = document.getElementById("hero-bio");
  if (bioEl && data.bio) bioEl.textContent = data.bio;

  const statsEl = document.getElementById("hero-stats");
  if (statsEl && data.about?.stats) {
    statsEl.innerHTML = data.about.stats
      .map(
        (s) => `
      <div class="metric-cell">
        <span class="metric-val">${s.value}</span>
        <span class="metric-lbl">${s.label}</span>
      </div>`
      )
      .join("");
  }
}

function initTypewriter(roles) {
  const el = document.getElementById("typewriter");
  if (!el || !roles.length) return;

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function step() {
    const current = roles[roleIdx];
    if (deleting) {
      charIdx--;
      el.textContent = current.slice(0, charIdx);
      if (charIdx <= 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(step, 350);
        return;
      }
      setTimeout(step, 40);
    } else {
      charIdx++;
      el.textContent = current.slice(0, charIdx);
      if (charIdx >= current.length) {
        deleting = true;
        setTimeout(step, 2000);
        return;
      }
      setTimeout(step, 70);
    }
  }

  setTimeout(step, 1800);
}

function renderProjects(projects) {
  const list = document.getElementById("work-list");
  if (!list) return;
  list.innerHTML = "";

  projects.forEach((proj, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const row = document.createElement("article");
    row.className = "work-row reveal";

    const tagsHtml = (proj.tags || [])
      .map((t) => `<span class="tag-chip">${t}</span>`)
      .join("");

    const liveLink =
      proj.live && proj.live !== "#"
        ? `<a href="${proj.live}" target="_blank" rel="noopener noreferrer" class="mini-action primary">Live ↗</a>`
        : "";

    row.innerHTML = `
      <span class="work-idx">${num}</span>
      <button type="button" class="work-title-btn" data-proj-idx="${idx}">
        <h3 class="work-title">${proj.title}</h3>
      </button>
      <div>
        <p class="work-desc">${proj.description}</p>
        <div class="work-tags">${tagsHtml}</div>
      </div>
      <div class="work-actions">
        <button type="button" class="mini-action" data-proj-idx="${idx}">Details</button>
        <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="mini-action">GitHub ↗</a>
        ${liveLink}
      </div>
    `;

    row.querySelectorAll("[data-proj-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(proj, num));
    });

    list.appendChild(row);
  });
}

function renderAboutAndSkills(about, skillGroups) {
  const desc = document.getElementById("about-description");
  if (desc && about?.description) desc.textContent = about.description;

  const tabsEl = document.getElementById("skills-tabs");
  if (!tabsEl) return;

  const categories = ["All", ...skillGroups.map((g) => g.category)];

  function drawTabs() {
    tabsEl.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-pill ${activeSkillFilter === cat ? "active" : ""}`;
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeSkillFilter = cat;
        drawTabs();
        drawGrid();
      });
      tabsEl.appendChild(btn);
    });
  }

  function drawGrid() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;
    grid.innerHTML = "";

    skillGroups.forEach((group) => {
      if (activeSkillFilter === "All" || activeSkillFilter === group.category) {
        group.items.forEach((item) => {
          const cell = document.createElement("div");
          cell.className = "skill-cell";
          cell.innerHTML = `
            <span class="skill-name">${item}</span>
            <span class="skill-cat">${group.category}</span>
          `;
          grid.appendChild(cell);
        });
      }
    });
  }

  drawTabs();
  drawGrid();
}

function initProcessSlider() {
  const track = document.getElementById("process-track");
  const prevBtn = document.getElementById("process-prev");
  const nextBtn = document.getElementById("process-next");
  const counter = document.getElementById("process-counter");
  const bar = document.getElementById("process-progress-bar");
  if (!track || !prevBtn || !nextBtn) return;

  const slides = track.querySelectorAll(".process-slide");
  const total = slides.length;
  let index = 0;

  function update() {
    const isDesktop = window.innerWidth >= 768;
    const maxIndex = isDesktop ? Math.max(0, total - 2) : total - 1;
    if (index > maxIndex) index = maxIndex;
    if (index < 0) index = 0;

    const stepPercent = isDesktop ? 50 : 100;
    track.style.transform = `translateX(-${index * stepPercent}%)`;
    if (counter) counter.textContent = `0${index + 1} / 0${total}`;
    if (bar) {
      const pct = ((index + (isDesktop ? 2 : 1)) / total) * 100;
      bar.style.width = `${Math.min(100, pct)}%`;
    }
  }

  prevBtn.addEventListener("click", () => {
    index = Math.max(0, index - 1);
    update();
  });

  nextBtn.addEventListener("click", () => {
    const isDesktop = window.innerWidth >= 768;
    const maxIndex = isDesktop ? Math.max(0, total - 2) : total - 1;
    index = index >= maxIndex ? 0 : index + 1;
    update();
  });

  window.addEventListener("resize", update);
  update();
}

function renderJournal(entries) {
  const grid = document.getElementById("journal-grid");
  if (!grid) return;
  grid.innerHTML = "";

  entries.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "journal-card reveal";
    card.innerHTML = `
      <div class="journal-meta">
        <span>${entry.tag}</span>
        <span>${entry.date}</span>
      </div>
      <h3>${entry.title}</h3>
      <p>${entry.excerpt}</p>
      <span class="journal-read">Read Note →</span>
    `;
    card.addEventListener("click", () => openJournalModal(entry));
    grid.appendChild(card);
  });
}

function renderContact(contact) {
  const introEl = document.getElementById("contact-intro");
  if (introEl && contact?.intro) introEl.textContent = contact.intro;

  const emailEl = document.getElementById("contact-email");
  if (emailEl && contact?.email) {
    emailEl.textContent = contact.email;
    emailEl.href = `mailto:${contact.email}`;
  }

  const socialsEl = document.getElementById("contact-socials");
  if (socialsEl && contact?.socials) {
    socialsEl.innerHTML = contact.socials
      .map(
        (s) =>
          `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-pill">${s.label} ↗</a>`
      )
      .join("");
  }
}

function renderFooter(footerText) {
  const copyEl = document.getElementById("footer-copy");
  if (copyEl && footerText) {
    copyEl.textContent = `${footerText} © ${new Date().getFullYear()}`;
  }
}

function initLiveClock() {
  const el = document.getElementById("live-clock");
  if (!el) return;
  function updateClock() {
    try {
      const now = new Date();
      el.textContent =
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true
        }) + " IST";
    } catch {
      el.textContent = "IST";
    }
  }
  updateClock();
  setInterval(updateClock, 30000);
}

function initScrollHeaderAndProgress() {
  const header = document.getElementById("site-header");
  const progress = document.getElementById("scroll-progress");

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (progress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? (y / docH) * 100 : 0;
        progress.style.width = `${pct}%`;
      }
    },
    { passive: true }
  );
}

function initFullscreenMenu() {
  const toggleBtn = document.getElementById("menu-toggle-btn");
  const closeBtn = document.getElementById("menu-close-btn");
  const menu = document.getElementById("fullscreen-menu");
  if (!toggleBtn || !menu) return;

  function openMenu() {
    menu.classList.add("open");
    menu.setAttribute("aria-hidden", "false");
    toggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    menu.classList.remove("open");
    menu.setAttribute("aria-hidden", "true");
    toggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  toggleBtn.addEventListener("click", openMenu);
  closeBtn?.addEventListener("click", closeMenu);
  menu.querySelectorAll(".stagger-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) closeMenu();
  });
}

function initCopyButtons(email) {
  const copy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(() => showToast("Email copied to clipboard"));
    } else {
      showToast(email);
    }
  };
  document.getElementById("copy-email-hero")?.addEventListener("click", copy);
  document.getElementById("copy-email-btn")?.addEventListener("click", copy);
}

const WEB3FORMS_ACCESS_KEY = "2faef498-678d-46e6-9cbb-a35bd28480dc";

function initContactForm(receiverEmail) {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("form-submit-btn");
  const submitLabel = submitBtn?.querySelector("span:first-child");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (form.website && form.website.value) return;

    const nameErr = document.getElementById("name-error");
    const emailErr = document.getElementById("email-error");
    const msgErr = document.getElementById("message-error");
    nameErr.textContent = "";
    emailErr.textContent = "";
    msgErr.textContent = "";
    if (feedback) feedback.textContent = "";

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim() || "Portfolio Message";
    const message = form.message.value.trim();

    let valid = true;
    if (name.length < 2) {
      nameErr.textContent = "Please enter your name.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailErr.textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (message.length < 5) {
      msgErr.textContent = "Please write a message.";
      valid = false;
    }
    if (!valid) return;

    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = "Sending...";
    if (feedback) feedback.textContent = "Sending message...";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: "Sambit Portfolio",
          subject: `[Portfolio] ${subject}`,
          name,
          email,
          replyto: email,
          message,
          botcheck: false
        })
      });

      const result = await res.json().catch(() => null);
      if (!res.ok || !result?.success) {
        throw new Error(result?.message || "Failed to send message");
      }

      if (feedback) feedback.textContent = "Message sent! Thanks for reaching out.";
      showToast("Message sent to Sambit!");
      form.reset();
    } catch (err) {
      const errText = err?.message
        ? `Could not send: ${err.message}`
        : `Could not send right now. Please email ${receiverEmail}.`;
      if (feedback) feedback.textContent = errText;
      showToast("Failed to send message. Please try again.");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = "Send Message";
    }
  });
}

let modalCloseFn = null;

function initModal() {
  const backdrop = document.getElementById("editorial-modal");
  const closeBtn = document.getElementById("modal-close");
  if (!backdrop) return;

  modalCloseFn = () => {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  closeBtn?.addEventListener("click", modalCloseFn);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) modalCloseFn();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("open")) modalCloseFn();
  });
}

function openProjectModal(project, num) {
  const backdrop = document.getElementById("editorial-modal");
  const kicker = document.getElementById("modal-kicker");
  const body = document.getElementById("modal-body");
  if (!backdrop || !body) return;

  if (kicker) kicker.textContent = `PROJECT ${num}`;
  const tagsHtml = (project.tags || []).map((t) => `<span class="tag-chip">${t}</span>`).join("");
  const liveBtn =
    project.live && project.live !== "#"
      ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn-editorial btn-ivory">Visit Live Demo ↗</a>`
      : "";

  body.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <div class="work-tags" style="margin-bottom: 1.5rem;">${tagsHtml}</div>
    <p>Built by Sambit Sourav as part of my hands-on web development &amp; vibe coding journey — focusing on clean code, responsive layouts, and real functionality.</p>
    <div class="modal-actions">
      ${liveBtn}
      <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn-editorial btn-outline">View GitHub Repository ↗</a>
    </div>
  `;

  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function openJournalModal(entry) {
  const backdrop = document.getElementById("editorial-modal");
  const kicker = document.getElementById("modal-kicker");
  const body = document.getElementById("modal-body");
  if (!backdrop || !body) return;

  if (kicker) kicker.textContent = `${entry.tag} • ${entry.date}`;
  const paragraphs = (entry.body || []).map((p) => `<p>${p}</p>`).join("");

  body.innerHTML = `
    <h3>${entry.title}</h3>
    ${paragraphs}
  `;

  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function initRevealObserver() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => observer.observe(el));
}

function initKingCard3D() {
  const card = document.querySelector(".king-card-3d");
  const stage = document.querySelector(".king-card-stage");
  if (!card || !stage) return;

  let rotY = 0;
  let tiltX = 0;
  const baseVelY = 0.25;
  let extraVelY = 0;

  let lastX = null;
  let lastY = null;

  function applyDrag(clientX, clientY) {
    if (lastX !== null && lastY !== null) {
      const dx = clientX - lastX;
      const dy = clientY - lastY;
      extraVelY = Math.max(-6, Math.min(6, extraVelY + dx * 0.08));
      tiltX = Math.max(-22, Math.min(22, tiltX - dy * 0.16));
    }
    lastX = clientX;
    lastY = clientY;
  }

  function resetDrag() {
    lastX = null;
    lastY = null;
  }

  stage.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      applyDrag(e.clientX, e.clientY);
    },
    { passive: true }
  );

  stage.addEventListener("pointerleave", resetDrag);

  stage.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) {
        lastX = e.touches[0].clientX;
        lastY = e.touches[0].clientY;
      }
    },
    { passive: true }
  );

  stage.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 1) {
        e.preventDefault();
        applyDrag(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: false }
  );

  stage.addEventListener("touchend", resetDrag, { passive: true });
  stage.addEventListener("touchcancel", resetDrag, { passive: true });

  function tick(time) {
    rotY += baseVelY + extraVelY;
    extraVelY *= 0.92;
    tiltX *= 0.94;

    const autoTiltX = Math.sin(time * 0.0012) * 8 + tiltX;
    const autoTiltZ = Math.cos(time * 0.001) * 3;
    const floatY = Math.sin(time * 0.0018) * 7;

    card.style.transform = `translateY(${floatY.toFixed(2)}px) rotateX(${autoTiltX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${autoTiltZ.toFixed(2)}deg)`;
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function showToast(msg) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const div = document.createElement("div");
  div.className = "toast-msg";
  div.textContent = msg;
  container.appendChild(div);
  setTimeout(() => {
    div.style.opacity = "0";
    div.style.transition = "opacity 0.3s ease";
    setTimeout(() => div.remove(), 300);
  }, 2800);
}
