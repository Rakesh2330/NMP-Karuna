/* ==========================================================================
   MPM Karuna Hospital — Shared Interactive Script
   Preserves all 12 existing DEPTS, search, filters, drawer & 3-step wizard
   ========================================================================== */

(function () {
  "use strict";

  const DEPTS = [
    {
      id: "cardiology",
      name: "Cardiology",
      cat: "vital",
      tag: "Heart Care",
      desc: "Preventive heart screening, blood pressure clinics, and 24×7 cardiac emergency support.",
      services: ["ECG, 2D Echo & TMT", "Hypertension & Lipid Care", "Cardiac Emergency Triage"],
      schedule: "Mon – Sat · Morning & Evening OPD",
      keywords: "heart chest bp ecg echo cardiac",
      icon: `<path d="M12 20s-7-4.5-9-9.2C1.6 7.5 3.8 4.5 7 4.5c2 0 3.7 1.1 5 2.8 1.3-1.7 3-2.8 5-2.8 3.2 0 5.4 3 4 6.3C19 15.5 12 20 12 20Z"/><path d="M5 12h3.5l1.5-3 2.5 6 1.5-3H19"/>`,
    },
    {
      id: "neurology",
      name: "Neurology & Spine",
      cat: "vital",
      tag: "Brain & Spine",
      desc: "Dedicated care for headaches, stroke pathways, nerve disorders, and spine health.",
      services: ["Acute Stroke Readiness", "Migraine & Nerve Clinics", "Back & Spine Evaluation"],
      schedule: "Mon – Sat · By Appointment",
      keywords: "brain spine stroke migraine headache nerve",
      icon: `<path d="M12 3a5 5 0 0 0-5 5v1a3.5 3.5 0 0 0-2 6 3.5 3.5 0 0 0 4 4.5V21m3-18a5 5 0 0 1 5 5v1a3.5 3.5 0 0 1 2 6 3.5 3.5 0 0 1-4 4.5V21m-3-18v18"/>`,
    },
    {
      id: "pulmonology",
      name: "Pulmonology",
      cat: "vital",
      tag: "Lungs & ICU",
      desc: "Respiratory evaluation for asthma, COPD, sleep concerns, and critical care ventilation.",
      services: ["Asthma & Allergy Clinic", "COPD & Cough Care", "Critical Care ICU Support"],
      schedule: "Mon – Sat · 24×7 ICU Coverage",
      keywords: "lungs asthma cough breathing icu",
      icon: `<path d="M12 4v8m0-2c-3 0-6 2.5-6 7.2 0 2.1 1.2 2.8 2.6 2.8 2 0 3.4-2.2 3.4-4.8m0-5.2c3 0 6 2.5 6 7.2 0 2.1-1.2 2.8-2.6 2.8-2 0-3.4-2.2-3.4-4.8"/>`,
    },
    {
      id: "orthopedics",
      name: "Orthopedics",
      cat: "surgical",
      tag: "Bone & Joint",
      desc: "Fracture trauma stabilization, arthritis care, sports injuries, and joint replacement.",
      services: ["24×7 Fracture & Trauma", "Knee & Hip Replacement", "Physiotherapy Recovery"],
      schedule: "Mon – Sat · Morning & Evening OPD",
      keywords: "bone joint knee hip fracture sports arthritis",
      icon: `<path d="M7 17 17 7M6.5 6.5a2.5 2.5 0 1 1 3.5 3.5M17.5 17.5a2.5 2.5 0 1 1-3.5-3.5"/>`,
    },
    {
      id: "general-surgery",
      name: "General Surgery",
      cat: "surgical",
      tag: "Laparoscopic",
      desc: "Minimally invasive keyhole procedures focused on safety and faster recovery.",
      services: ["Laparoscopic Gallbladder & Hernia", "Appendix & Abdominal Care", "Day-Care Minor Suites"],
      schedule: "Mon – Sat · By Appointment",
      keywords: "surgery hernia appendix gallbladder keyhole operation",
      icon: `<path d="m14.5 5.5 4 4L9 19H5v-4L14.5 5.5Z"/><path d="m12.5 7.5 4 4"/>`,
    },
    {
      id: "ent",
      name: "ENT & Head-Neck",
      cat: "surgical",
      tag: "Ear, Nose, Throat",
      desc: "Modern diagnostics and treatment for sinus, hearing, voice, and tonsil concerns.",
      services: ["Sinus & Allergy Care", "Hearing & Balance Tests", "Tonsil & Throat Procedures"],
      schedule: "Mon – Sat · By Appointment",
      keywords: "ear nose throat sinus hearing tonsil",
      icon: `<path d="M6 10a6 6 0 1 1 11.4 2.6c-.8 1.6-2.4 2.4-2.8 4.2-.3 1.4-1.3 2.2-2.6 2.2-1.8 0-3-1.2-3-3"/>`,
    },
    {
      id: "obgyn",
      name: "OB-GYN & Maternity",
      cat: "family",
      tag: "Women’s Health",
      desc: "Supportive antenatal guidance, safe birthing suites, and lifelong women’s care.",
      services: ["Antenatal & Delivery Suites", "PCOS & Hormonal Clinics", "Preventive Screening"],
      schedule: "Mon – Sat · 24×7 Labor Support",
      keywords: "pregnancy maternity delivery women baby pcos",
      icon: `<circle cx="12" cy="8.5" r="4.5"/><path d="M12 13v8m-3.5-3.5h7"/>`,
    },
    {
      id: "pediatrics",
      name: "Pediatrics & NICU",
      cat: "family",
      tag: "Child Care",
      desc: "Gentle newborn, infant, child, and adolescent care through every growth milestone.",
      services: ["Newborn & NICU Unit", "Routine Immunizations", "Growth & Fever Clinics"],
      schedule: "Mon – Sat · Morning & Evening OPD",
      keywords: "child baby kids newborn vaccine nicu fever",
      icon: `<circle cx="12" cy="12" r="8.5"/><path d="M9 11h.01M15 11h.01M9.2 14.8c.7 1 1.7 1.5 2.8 1.5s2.1-.5 2.8-1.5"/>`,
    },
    {
      id: "internal-medicine",
      name: "Internal Medicine",
      cat: "family",
      tag: "Adult & Diabetes",
      desc: "Primary adult care for fevers, diabetes, thyroid disorders, and preventive reviews.",
      services: ["Diabetes & Thyroid Care", "Fever & Infection Clinics", "Annual Health Reviews"],
      schedule: "Mon – Sat · Full-Day OPD",
      keywords: "fever diabetes sugar thyroid physician checkup",
      icon: `<path d="M6 4v5a4 4 0 0 0 8 0V4m-4 9v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="12" r="2"/>`,
    },
    {
      id: "gastro",
      name: "Gastroenterology",
      cat: "support",
      tag: "Digestive & Liver",
      desc: "Targeted care for acidity, liver health, digestive disorders, and endoscopy planning.",
      services: ["Acidity & IBS Care", "Fatty Liver Clinics", "Diagnostic Endoscopy"],
      schedule: "Mon – Sat · By Appointment",
      keywords: "stomach liver acidity ulcer endoscopy",
      icon: `<path d="M10 4c0 3 2 4 4.5 4.5S19 10 19 13.5c0 3.6-2.8 6.5-6.5 6.5-2.6 0-4.5-1.2-5.5-3-1-1.9-1.5-5.3 1-7"/>`,
    },
    {
      id: "nephrology",
      name: "Nephrology",
      cat: "support",
      tag: "Kidney & Dialysis",
      desc: "Kidney protection clinics, stone evaluations, and scheduled dialysis support.",
      services: ["Kidney Health Clinics", "Dialysis Planning", "Stone & Urinary Care"],
      schedule: "Mon – Sat · Scheduled Slots",
      keywords: "kidney renal dialysis stone urine",
      icon: `<path d="M8.5 5.5c-2.5 0-4 2.5-4 6 0 4 1.8 7 4.2 7 1.6 0 2.3-1.4 2.3-3s-1-2-1-3.5 1-2.2 1-3.5-.9-3-2.5-3Zm7 0c2.5 0 4 2.5 4 6 0 4-1.8 7-4.2 7-1.6 0-2.3-1.4-2.3-3s1-2 1-3.5-1-2.2-1-3.5.9-3 2.5-3Z"/>`,
    },
    {
      id: "diagnostics",
      name: "Diagnostics & Lab",
      cat: "support",
      tag: "Scans & Pathology",
      desc: "Accurate lab testing, digital X-ray, ultrasound, and quick reporting on campus.",
      services: ["Pathology & Blood Panels", "Digital X-Ray & Ultrasound", "24×7 Emergency Lab"],
      schedule: "Daily · 24×7 Emergency Lab",
      keywords: "lab blood test xray ultrasound scan report",
      icon: `<path d="M9 3h6m-4 0v5l-5 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M8 14h8"/>`,
    },
  ];

  // Expose cleanly for inner pages
  window.MPM_DEPTS = DEPTS;

  const CHECK_SVG = `<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;

  /* ---------- Sticky Header Scroll State ---------- */
  const header = document.getElementById("site-header");
  if (header) {
    const syncScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", syncScroll, { passive: true });
    syncScroll();
  }

  /* ---------- Mobile Menu ---------- */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const closeMobileMenu = () => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.hidden = true;
  };
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      mobileDrawer.hidden = open;
    });
    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", closeMobileMenu);
    });
  }

  /* ---------- Hero Search (Doctors & Specialities) ---------- */
  const heroInput = document.getElementById("hero-search-input");
  const heroResults = document.getElementById("hero-search-results");
  if (heroInput && heroResults) {
    const runSearch = () => {
      const q = heroInput.value.trim().toLowerCase();
      if (!q) {
        heroResults.hidden = true;
        heroResults.innerHTML = "";
        return;
      }
      const matches = DEPTS.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.tag.toLowerCase().includes(q) ||
          d.keywords.includes(q)
      ).slice(0, 6);

      heroResults.innerHTML = matches.length
        ? matches
            .map(
              (d) => `
          <button type="button" class="search-hit" data-open-dept="${d.id}">
            <div>
              <strong>${d.name}</strong>
              <small>${d.tag} · ${d.schedule}</small>
            </div>
            <span class="search-hit-tag">View →</span>
          </button>`
            )
            .join("")
        : `<button type="button" class="search-hit" data-open-booking="">
            <div>
              <strong>No exact specialty match</strong>
              <small>Book a general consultation instead</small>
            </div>
            <span class="search-hit-tag">Book →</span>
          </button>`;

      heroResults.hidden = false;
    };

    heroInput.addEventListener("input", runSearch);
    heroInput.addEventListener("focus", runSearch);
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".hero-search")) heroResults.hidden = true;
    });
  }

  /* ---------- Specialities Grid & Filter ---------- */
  const specGrid = document.getElementById("spec-grid");
  let activeCat = "all";
  function renderSpecialities() {
    if (!specGrid) return;
    const list = activeCat === "all" ? DEPTS : DEPTS.filter((d) => d.cat === activeCat);
    specGrid.innerHTML = list
      .map(
        (d) => `
      <article class="spec-card">
        <span class="spec-ico" aria-hidden="true">
          <svg class="ico" viewBox="0 0 24 24">${d.icon}</svg>
        </span>
        <h3>${d.name}</h3>
        <p>${d.desc}</p>
        <div class="spec-foot">
          <button type="button" class="link-btn" data-open-dept="${d.id}">Details →</button>
          <button type="button" class="link-btn link-btn-navy" data-open-booking="${d.name}">Book</button>
        </div>
      </article>`
      )
      .join("");
  }
  renderSpecialities();

  document.querySelectorAll(".filter-btn[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn[data-cat]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeCat = btn.dataset.cat;
      renderSpecialities();
    });
  });

  /* ---------- Department Slide-Over Drawer ---------- */
  const deptBackdrop = document.getElementById("dept-backdrop");
  const deptClose = document.getElementById("dept-close");
  const deptBookBtn = document.getElementById("dept-book-btn");
  let currentDeptName = "";

  function openDeptDrawer(id) {
    if (!deptBackdrop) return;
    const d = DEPTS.find((x) => x.id === id);
    if (!d) return;
    currentDeptName = d.name;
    document.getElementById("dept-tag").textContent = d.tag;
    document.getElementById("dept-title").textContent = d.name;
    document.getElementById("dept-desc").textContent = d.desc;
    document.getElementById("dept-services").innerHTML = d.services
      .map((s) => `<li>${CHECK_SVG}<span>${s}</span></li>`)
      .join("");
    document.getElementById("dept-schedule").textContent = d.schedule;
    deptBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (deptClose) deptClose.focus();
  }

  function closeDeptDrawer() {
    if (!deptBackdrop) return;
    deptBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  if (deptClose) deptClose.addEventListener("click", closeDeptDrawer);
  if (deptBackdrop) {
    deptBackdrop.addEventListener("click", (e) => {
      if (e.target === deptBackdrop) closeDeptDrawer();
    });
  }

  /* ---------- 3-Step Booking Modal / Wizard ---------- */
  const bookBackdrop = document.getElementById("book-backdrop");
  const bookClose = document.getElementById("book-close");
  const wizPills = document.getElementById("wiz-dept-pills");
  const wizNext1 = document.getElementById("wiz-next-1");
  const wizNext2 = document.getElementById("wiz-next-2");
  const wizHint1 = document.getElementById("wiz-step1-hint");
  const wizDate = document.getElementById("wiz-date");
  const wizSummary = document.getElementById("wiz-summary");
  const wizForm = document.getElementById("wiz-form");
  const wizError = document.getElementById("wiz-error");
  const wizSubmitBtn = document.getElementById("wiz-submit");

  let wizDept = "";
  let wizSlot = "Morning · 9 AM – 12:30 PM";
  let currentStep = 1;

  const today = new Date().toISOString().split("T")[0];
  if (wizDate) {
    wizDate.min = today;
    wizDate.value = today;
  }

  if (wizPills) {
    wizPills.innerHTML = DEPTS.map(
      (d) => `<button type="button" class="wiz-pill" data-wiz-dept="${d.name}">${d.name}</button>`
    ).join("");
  }

  function setStep(step) {
    currentStep = step;
    if (!wizForm) return;
    wizForm.querySelectorAll(".wiz-pane").forEach((p) => {
      p.hidden = p.dataset.pane !== String(step);
    });
    document.querySelectorAll(".wiz-step").forEach((btn) => {
      const n = Number(btn.dataset.stepDot);
      btn.classList.toggle("active", n === step);
      btn.classList.toggle("done", step === "done" || (typeof step === "number" && n < step));
    });
    if (step === 3 && wizSummary && wizDate) {
      wizSummary.textContent = `${wizDept} · ${wizDate.value} · ${wizSlot}`;
    }
    if (wizError) wizError.hidden = true;
  }

  function selectWizDept(name) {
    wizDept = name;
    if (wizPills) {
      wizPills.querySelectorAll(".wiz-pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.wizDept === name);
      });
    }
    if (wizNext1) wizNext1.disabled = !name;
    if (wizHint1) wizHint1.textContent = name || "Select a specialty to continue";
  }

  function openBookingModal(preselect) {
    if (!bookBackdrop) {
      window.location.href = "appointment.html";
      return;
    }
    closeDeptDrawer();
    if (preselect) {
      selectWizDept(preselect);
      setStep(2);
    } else {
      setStep(1);
    }
    bookBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (bookClose) bookClose.focus();
  }

  function closeBookingModal() {
    if (!bookBackdrop) return;
    bookBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  if (bookClose) bookClose.addEventListener("click", closeBookingModal);
  if (bookBackdrop) {
    bookBackdrop.addEventListener("click", (e) => {
      if (e.target === bookBackdrop) closeBookingModal();
    });
  }

  if (wizPills) {
    wizPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".wiz-pill");
      if (!btn) return;
      selectWizDept(btn.dataset.wizDept);
    });
  }

  // Clickable wizard step tabs (fixes previous dead UI buttons)
  document.querySelectorAll(".wiz-step").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = Number(tab.dataset.stepDot);
      if (currentStep === "done") return;
      if (target === 1) setStep(1);
      if (target === 2 && wizDept) setStep(2);
      if (target === 3 && wizDept && wizDate && wizDate.value) setStep(3);
    });
  });

  if (wizNext1) {
    wizNext1.addEventListener("click", () => {
      if (wizDept) setStep(2);
    });
  }

  document.querySelectorAll(".slot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".slot-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      wizSlot = btn.dataset.slot;
    });
  });

  if (wizNext2) {
    wizNext2.addEventListener("click", () => {
      if (!wizDate || !wizDate.value) {
        if (wizDate) wizDate.setAttribute("aria-invalid", "true");
        return;
      }
      wizDate.removeAttribute("aria-invalid");
      setStep(3);
    });
  }

  document.querySelectorAll("[data-prev]").forEach((btn) => {
    btn.addEventListener("click", () => setStep(Number(btn.dataset.prev)));
  });

  if (deptBookBtn) {
    deptBookBtn.addEventListener("click", () => {
      openBookingModal(currentDeptName);
    });
  }

  if (wizForm) {
    wizForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameEl = document.getElementById("wiz-name");
      const phoneEl = document.getElementById("wiz-phone");
      const name = (nameEl?.value || "").trim();
      const phone = (phoneEl?.value || "").trim();

      if (name.length < 2) {
        nameEl.setAttribute("aria-invalid", "true");
        wizError.textContent = "Please enter the patient’s full name.";
        wizError.hidden = false;
        nameEl.focus();
        return;
      }
      nameEl.removeAttribute("aria-invalid");

      if (phone.replace(/\D/g, "").length < 8) {
        phoneEl.setAttribute("aria-invalid", "true");
        wizError.textContent = "Please enter a valid contact phone number.";
        wizError.hidden = false;
        phoneEl.focus();
        return;
      }
      phoneEl.removeAttribute("aria-invalid");
      wizError.hidden = true;

      // Clear loading state before draft confirmation
      const origText = wizSubmitBtn.textContent;
      wizSubmitBtn.disabled = true;
      wizSubmitBtn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>Submitting...</span>`;

      setTimeout(() => {
        const ref = "MPM-2026-" + String(Math.floor(1000 + Math.random() * 9000));
        document.getElementById("ticket-ref").textContent = ref;
        document.getElementById("ticket-name").textContent = name;
        document.getElementById("ticket-dept").textContent = wizDept;
        document.getElementById("ticket-when").textContent = `${wizDate.value} · ${wizSlot}`;
        wizSubmitBtn.disabled = false;
        wizSubmitBtn.textContent = origText;
        setStep("done");
      }, 600);
    });
  }

  const wizReset = document.getElementById("wiz-reset");
  if (wizReset) {
    wizReset.addEventListener("click", () => {
      if (wizForm) wizForm.reset();
      selectWizDept("");
      if (wizDate) wizDate.value = today;
      setStep(1);
    });
  }

  /* ---------- Delegated Click Handlers ---------- */
  document.addEventListener("click", (e) => {
    const deptBtn = e.target.closest("[data-open-dept]");
    if (deptBtn) {
      if (heroResults) heroResults.hidden = true;
      openDeptDrawer(deptBtn.dataset.openDept);
      return;
    }
    const bookBtn = e.target.closest("[data-open-booking]");
    if (bookBtn) {
      if (heroResults) heroResults.hidden = true;
      openBookingModal(bookBtn.dataset.openBooking || "");
    }
  });

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const open = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!open));
      const panel = trigger.nextElementSibling;
      if (panel) panel.hidden = open;
    });
  });

  /* ---------- Escape Closes Overlays ---------- */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDeptDrawer();
      closeBookingModal();
      closeMobileMenu();
      if (heroResults) heroResults.hidden = true;
    }
  });
})();
