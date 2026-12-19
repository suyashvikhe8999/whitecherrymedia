/* =========================================================================
   White Cherry Media — Interactive Behavior & Dynamic Rendering
   Reads all editable brand/link/niche data from config.js (window.WC_CONFIG)
   ========================================================================= */

(() => {
  const CFG = window.WC_CONFIG;
  let activeStep = 0;
  let formRole = "brand";
  const selectedFormNiches = new Set();

  const ICONS = {
    users: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    smartphone: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="m10 9 5 3-5 3V9z"/></svg>`,
    megaphone: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
    scissors: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88"/><path d="M14.47 14.48 20 20"/><path d="M8.12 8.12 12 12"/></svg>`,
    video: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>`,
    check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
  };

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__wcToastTimer);
    window.__wcToastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function hydrateBrandAndSocials() {
    const { socials, brand } = CFG;
    const mailto = `mailto:${socials.gmail.address}`;

    // Hero links
    const heroIg = document.getElementById("hero-ig");
    const heroLi = document.getElementById("hero-li");
    const heroGm = document.getElementById("hero-gmail");
    if (heroIg) heroIg.href = socials.instagram.url;
    if (heroLi) heroLi.href = socials.linkedin.url;
    if (heroGm) heroGm.href = mailto;

    // Contact cards
    document.getElementById("card-ig").href = socials.instagram.url;
    document.getElementById("handle-ig").textContent = socials.instagram.handle;
    document.getElementById("card-li").href = socials.linkedin.url;
    document.getElementById("handle-li").textContent = socials.linkedin.handle;
    document.getElementById("card-gmail").href = mailto;
    document.getElementById("arrow-gmail").href = mailto;
    document.getElementById("handle-gmail").textContent = socials.gmail.address;

    // Footer
    document.getElementById("footer-ig").href = socials.instagram.url;
    document.getElementById("footer-li").href = socials.linkedin.url;
    document.getElementById("footer-gmail").href = mailto;
    document.getElementById("footer-tagline").textContent = brand.tagline;
    document.getElementById("footer-copy").textContent = `© ${brand.year} ${brand.name}. All rights reserved.`;

    // Snapshot stats
    const statsEl = document.getElementById("snapshot-stats");
    statsEl.innerHTML = CFG.snapshotStats
      .map(
        (s) => `
        <div class="stat-box">
          <div class="stat-num">${s.value}</div>
          <div class="stat-label">${s.label}</div>
        </div>`
      )
      .join("");

    // Copy Gmail button
    document.getElementById("copy-email-btn").addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(socials.gmail.address)
          .then(() => showToast(`Copied ${socials.gmail.address}`))
          .catch(() => showToast(`Email: ${socials.gmail.address}`));
      } else {
        showToast(`Email: ${socials.gmail.address}`);
      }
    });
  }

  function renderMarquee() {
    const track = document.getElementById("marquee-track");
    const groupHtml = CFG.niches
      .map((n) => `<span>${n}</span><span class="marquee-sep">✦</span>`)
      .join("");
    track.innerHTML = `
      <div class="marquee-group">${groupHtml}</div>
      <div class="marquee-group" aria-hidden="true">${groupHtml}</div>
    `;
  }

  function renderServices() {
    const grid = document.getElementById("services-grid");
    const cards = CFG.services
      .map(
        (srv) => `
        <article class="service-card">
          <div>
            <div class="service-icon" aria-hidden="true">${ICONS[srv.icon] || ICONS.users}</div>
            <h3 class="service-title">${srv.title}</h3>
            <p class="service-desc">${srv.description}</p>
          </div>
          <div>
            <div class="service-tags">
              ${srv.tags.map((t) => `<span class="chip">${t}</span>`).join("")}
            </div>
            <button type="button" class="service-action" data-service="${srv.title}">
              Inquire about this →
            </button>
          </div>
        </article>`
      )
      .join("");

    const featured = `
      <article class="service-featured">
        <div>
          <span class="badge-light">All-Inclusive Ops</span>
          <h3>End-to-End Campaign Execution</h3>
          <p>
            Zero back-and-forth chaos. From creator shortlisting, onboarding, scripts,
            and video approvals to creator management, payment negotiation, and your
            final wrap-up report.
          </p>
        </div>
        <a href="#process" class="service-featured-link">Explore the 7-step flow →</a>
      </article>
    `;

    grid.innerHTML = cards + featured;

    grid.querySelectorAll(".service-action").forEach((btn) => {
      btn.addEventListener("click", () => {
        const srvTitle = btn.getAttribute("data-service");
        jumpToForm("brand", srvTitle);
      });
    });
  }

  function renderProcess() {
    const tabs = document.getElementById("process-tabs");
    const panel = document.getElementById("process-panel");
    const total = CFG.executionSteps.length;

    tabs.innerHTML = CFG.executionSteps
      .map(
        (s, idx) => `
        <button
          type="button"
          role="tab"
          aria-selected="${idx === activeStep}"
          class="process-tab ${idx === activeStep ? "active" : ""}"
          data-step="${idx}"
        >
          <div class="process-tab-num">${s.num}</div>
          <div class="process-tab-title">${s.title}</div>
        </button>`
      )
      .join("");

    tabs.querySelectorAll(".process-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStep = Number(btn.getAttribute("data-step"));
        renderProcess();
      });
    });

    const step = CFG.executionSteps[activeStep];
    const pct = Math.round(((activeStep + 1) / total) * 100);

    panel.innerHTML = `
      <div class="process-panel-grid">
        <div>
          <div class="process-meta">
            <span class="step-badge">STEP ${step.num} OF 0${total}</span>
            <span style="font-size:0.84rem;color:var(--wc-taupe);font-weight:500;">${step.subtitle}</span>
          </div>
          <h3 class="process-heading">${step.title}</h3>
          <p class="process-desc">${step.description}</p>
          <ul class="process-points">
            ${step.points.map((pt) => `<li>${ICONS.check}<span>${pt}</span></li>`).join("")}
          </ul>
        </div>
        <div class="deliverable-box">
          <div class="deliverable-label">Key Deliverable</div>
          <div class="deliverable-value">${step.deliverable}</div>
          <div class="progress-rail" aria-hidden="true">
            <div class="progress-fill" style="width:${pct}%;"></div>
          </div>
          <div class="progress-caption">${pct}% through full campaign lifecycle</div>
        </div>
      </div>
      <div class="process-nav">
        <button type="button" class="step-nav-btn" id="prev-step" ${activeStep === 0 ? "disabled" : ""}>
          ← Previous Step
        </button>
        <span style="font-size:0.82rem;color:var(--wc-taupe);font-weight:600;">
          ${activeStep + 1} / ${total}
        </span>
        <button type="button" class="step-nav-btn" id="next-step" ${activeStep === total - 1 ? "disabled" : ""}>
          Next Step →
        </button>
      </div>
    `;

    document.getElementById("prev-step")?.addEventListener("click", () => {
      if (activeStep > 0) {
        activeStep -= 1;
        renderProcess();
      }
    });
    document.getElementById("next-step")?.addEventListener("click", () => {
      if (activeStep < total - 1) {
        activeStep += 1;
        renderProcess();
      }
    });
  }

  function renderNichesShowcase() {
    const container = document.getElementById("niches-showcase");
    if (!container) return;

    container.innerHTML = CFG.niches
      .map(
        (niche, idx) => `
        <button type="button" class="niche-tile" data-niche="${niche}">
          <span class="niche-tile-num">${String(idx + 1).padStart(2, "0")}</span>
          <span class="niche-tile-name">${niche}</span>
          <span class="niche-tile-hint">Select for brief →</span>
        </button>`
      )
      .join("");

    container.querySelectorAll(".niche-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        const niche = btn.getAttribute("data-niche");
        selectedFormNiches.add(niche);
        renderFormNiches();
        jumpToForm("brand", "Influencer Marketing");
        showToast(`${niche} added to your campaign brief!`);
      });
    });
  }

  function renderFormOptions() {
    const select = document.getElementById("inp-service");
    const lblService = document.getElementById("lbl-service");
    const lblMessage = document.getElementById("lbl-message");
    const inpMessage = document.getElementById("inp-message");

    if (formRole === "brand") {
      lblService.textContent = "What service are you looking for?";
      lblMessage.textContent = "Tell us about your campaign goal & timeline";
      inpMessage.placeholder =
        "Share product details, target deliverables, preferred launch window, or budget range...";
      select.innerHTML = [
        ...CFG.services.map((s) => `<option value="${s.title}">${s.title}</option>`),
        `<option value="Full-Stack Bundle (Multiple Services)">Full-Stack Bundle (Multiple Services)</option>`
      ].join("");
    } else {
      lblService.textContent = "How would you like to work with us?";
      lblMessage.textContent = "Share your profile links, stats, or editing portfolio";
      inpMessage.placeholder =
        "Paste your Instagram / YouTube / clipping page handle, average views, or video editing portfolio link...";
      select.innerHTML = [
        `<option value="Creator Collaboration Inquiry">Creator Collaboration Inquiry</option>`,
        `<option value="Clipping Page Network Inquiry">Clipping Page Network Inquiry</option>`,
        `<option value="Apply as Video Editor">Apply as Video Editor</option>`
      ].join("");
    }
  }

  function renderFormNiches() {
    const group = document.getElementById("form-niche-chips");
    group.innerHTML = CFG.niches
      .map(
        (n) => `
        <button
          type="button"
          class="form-niche-chip ${selectedFormNiches.has(n) ? "selected" : ""}"
          data-chip="${n}"
        >
          ${n}
        </button>`
      )
      .join("");

    group.querySelectorAll(".form-niche-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const niche = btn.getAttribute("data-chip");
        if (selectedFormNiches.has(niche)) {
          selectedFormNiches.delete(niche);
        } else {
          selectedFormNiches.add(niche);
        }
        btn.classList.toggle("selected");
      });
    });
  }

  window.setFormRole = function (role) {
    formRole = role === "creator" ? "creator" : "brand";
    document.getElementById("role-brand").classList.toggle("active", formRole === "brand");
    document.getElementById("role-creator").classList.toggle("active", formRole === "creator");
    renderFormOptions();
  };

  window.jumpToForm = function (role, serviceName) {
    window.setFormRole(role);
    if (serviceName) {
      const select = document.getElementById("inp-service");
      if ([...select.options].some((o) => o.value === serviceName)) {
        select.value = serviceName;
      }
    }
    const target = document.getElementById("connect");
    target?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("inp-name")?.focus({ preventScroll: true }), 450);
  };

  function setupBriefForm() {
    document.getElementById("brief-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("inp-name").value.trim();
      const email = document.getElementById("inp-email").value.trim();
      const service = document.getElementById("inp-service").value;
      const message = document.getElementById("inp-message").value.trim();
      const nichesText = selectedFormNiches.size
        ? [...selectedFormNiches].join(", ")
        : "Not specified";

      const roleLabel = formRole === "brand" ? "Brand Campaign Inquiry" : "Creator / Editor Application";
      const subject = `[White Cherry Media] ${roleLabel} — ${service} (${name})`;
      const bodyLines = [
        `Hi White Cherry Media team,`,
        ``,
        `Type: ${roleLabel}`,
        `Name / Brand: ${name}`,
        `Reply Email: ${email}`,
        `Service / Track: ${service}`,
        `Target Niche(s): ${nichesText}`,
        ``,
        `Details:`,
        message || "(Please share next steps and availability.)",
        ``,
        `Best regards,`,
        name
      ];
      const body = bodyLines.join("\n");
      const to = CFG.socials.gmail.address;

      const gmailUrl =
        `https://mail.google.com/mail/?view=cm&fs=1` +
        `&to=${encodeURIComponent(to)}` +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

      const win = window.open(gmailUrl, "_blank", "noopener,noreferrer");
      if (!win) {
        window.location.href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }
      showToast("Opening your pre-filled Gmail draft!");
    });
  }

  function setupNavigationAndEffects() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");

    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    });

    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Reveal animations
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      reveals.forEach((el) => obs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("visible"));
    }

    // Active nav highlight on scroll
    const sectionIds = ["services", "process", "niches", "connect"];
    const navLinks = document.querySelectorAll(".nav-link");
    if ("IntersectionObserver" in window) {
      const navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              navLinks.forEach((l) => {
                l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`);
              });
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) navObs.observe(el);
      });
    }
  }

  // Boot
  hydrateBrandAndSocials();
  renderMarquee();
  renderServices();
  renderProcess();
  renderNichesShowcase();
  renderFormOptions();
  renderFormNiches();
  setupBriefForm();
  setupNavigationAndEffects();
})();
