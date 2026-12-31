/* ==========================================================================
   MPM Karuna Hospital — Directory, Drawer & 3-Step Booking Wizard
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
    },
  ];

  /* ---------- Mobile Menu ---------- */
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobile-menu");
  const closeNav = () => {
    burger.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  };
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    mobileMenu.hidden = open;
  });
  mobileMenu.querySelectorAll("a, button").forEach((el) => el.addEventListener("click", closeNav));

  /* ---------- Interactive Directory + Sticky Preview ---------- */
  const deptList = document.getElementById("dept-list");
  const deptSearch = document.getElementById("dept-search");
  const prevTag = document.getElementById("prev-tag");
  const prevName = document.getElementById("prev-name");
  const prevDesc = document.getElementById("prev-desc");
  const prevServices = document.getElementById("prev-services");
  const prevSchedule = document.getElementById("prev-schedule");
  const prevBookBtn = document.getElementById("prev-book-btn");

  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const drawerBookBtn = document.getElementById("drawer-book-btn");

  let activeCat = "all";
  let selectedId = DEPTS[0].id;

  function updatePreview(id) {
    const d = DEPTS.find((x) => x.id === id);
    if (!d) return;
    selectedId = d.id;
    prevTag.textContent = d.tag;
    prevName.textContent = d.name;
    prevDesc.textContent = d.desc;
    prevServices.innerHTML = d.services.map((s) => `<li>${s}</li>`).join("");
    prevSchedule.textContent = d.schedule;

    deptList.querySelectorAll(".dept-row").forEach((row) => {
      row.classList.toggle("selected", row.dataset.id === d.id);
    });
  }

  function openDrawer(id) {
    const d = DEPTS.find((x) => x.id === id);
    if (!d) return;
    selectedId = d.id;
    document.getElementById("drawer-tag").textContent = d.tag;
    document.getElementById("drawer-title").textContent = d.name;
    document.getElementById("drawer-desc").textContent = d.desc;
    document.getElementById("drawer-services").innerHTML = d.services.map((s) => `<li>${s}</li>`).join("");
    document.getElementById("drawer-schedule").textContent = d.schedule;
    drawerBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    drawerClose.focus();
  }

  function closeDrawer() {
    drawerBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  drawerClose.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", (e) => {
    if (e.target === drawerBackdrop) closeDrawer();
  });

  function renderDirectory() {
    const q = (deptSearch.value || "").trim().toLowerCase();
    const list = DEPTS.filter((d) => {
      const catOk = activeCat === "all" || d.cat === activeCat;
      const qOk =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.tag.toLowerCase().includes(q) ||
        d.desc.toLowerCase().includes(q) ||
        d.keywords.includes(q);
      return catOk && qOk;
    });

    if (!list.length) {
      deptList.innerHTML = `<p class="dept-empty">No matching departments. Try “Heart”, “Maternity”, “Ortho”, or “Lab”.</p>`;
      return;
    }

    if (!list.some((d) => d.id === selectedId)) {
      selectedId = list[0].id;
    }

    deptList.innerHTML = list
      .map((d, i) => {
        const num = String(i + 1).padStart(2, "0");
        const sel = d.id === selectedId ? " selected" : "";
        return `
        <button type="button" class="dept-row${sel}" data-id="${d.id}" role="listitem">
          <span class="d-num">${num}</span>
          <span class="d-name">${d.name}</span>
          <span class="d-tag">${d.tag}</span>
          <span class="d-arrow" aria-hidden="true">→</span>
        </button>`;
      })
      .join("");

    updatePreview(selectedId);
  }

  renderDirectory();

  deptList.addEventListener("click", (e) => {
    const row = e.target.closest(".dept-row");
    if (!row) return;
    updatePreview(row.dataset.id);
    if (window.innerWidth <= 1040) {
      openDrawer(row.dataset.id);
    }
  });

  deptList.addEventListener("mouseover", (e) => {
    if (window.innerWidth <= 1040) return;
    const row = e.target.closest(".dept-row");
    if (row && row.dataset.id !== selectedId) {
      updatePreview(row.dataset.id);
    }
  });

  deptSearch.addEventListener("input", renderDirectory);

  document.querySelectorAll(".cat-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".cat-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      activeCat = tab.dataset.cat;
      renderDirectory();
    });
  });

  /* ---------- Quick Care Finder Jumps ---------- */
  document.addEventListener("click", (e) => {
    const jump = e.target.closest("[data-jump-spec]");
    if (!jump) return;
    const id = jump.dataset.jumpSpec;
    activeCat = "all";
    deptSearch.value = "";
    document.querySelectorAll(".cat-tab").forEach((t) => {
      const isAll = t.dataset.cat === "all";
      t.classList.toggle("active", isAll);
      t.setAttribute("aria-selected", String(isAll));
    });
    selectedId = id;
    renderDirectory();
    document.getElementById("departments").scrollIntoView({ behavior: "smooth" });
    if (window.innerWidth <= 1040) {
      setTimeout(() => openDrawer(id), 350);
    }
  });

  /* ---------- 3-Step Booking Wizard ---------- */
  const pillsWrap = document.getElementById("wiz-dept-pills");
  const next1 = document.getElementById("wiz-next-1");
  const next2 = document.getElementById("wiz-next-2");
  const hint1 = document.getElementById("wiz-step1-hint");
  const wizDate = document.getElementById("wiz-date");
  const wizSummary = document.getElementById("wiz-summary-line");
  const wizForm = document.getElementById("wizard-form");

  let wizDept = "";
  let wizSlot = "Morning · 9 AM – 12:30 PM";

  const today = new Date().toISOString().split("T")[0];
  wizDate.min = today;
  wizDate.value = today;

  pillsWrap.innerHTML = DEPTS.map(
    (d) => `<button type="button" class="wiz-pill" data-wiz-dept="${d.name}">${d.name}</button>`
  ).join("");

  function goToStep(step) {
    document.querySelectorAll(".wiz-pane").forEach((p) => {
      p.hidden = p.dataset.pane !== String(step);
    });
    document.querySelectorAll(".wiz-step").forEach((dot) => {
      const n = Number(dot.dataset.stepDot);
      dot.classList.toggle("active", n === step);
      dot.classList.toggle("done", step === "done" || n < Number(step));
    });
    if (step === 3) {
      wizSummary.textContent = `${wizDept} · ${wizDate.value} · ${wizSlot}`;
    }
  }

  function preselectDepartment(name) {
    wizDept = name;
    pillsWrap.querySelectorAll(".wiz-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.wizDept === name);
    });
    next1.disabled = false;
    hint1.textContent = name;
    goToStep(2);
    document.getElementById("visit").scrollIntoView({ behavior: "smooth" });
  }

  pillsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".wiz-pill");
    if (!btn) return;
    wizDept = btn.dataset.wizDept;
    pillsWrap.querySelectorAll(".wiz-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    next1.disabled = false;
    hint1.textContent = wizDept;
  });

  next1.addEventListener("click", () => {
    if (wizDept) goToStep(2);
  });

  document.querySelectorAll(".slot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".slot-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      wizSlot = btn.dataset.slot;
    });
  });

  next2.addEventListener("click", () => {
    if (!wizDate.value) {
      wizDate.reportValidity();
      return;
    }
    goToStep(3);
  });

  document.querySelectorAll("[data-prev]").forEach((btn) => {
    btn.addEventListener("click", () => goToStep(Number(btn.dataset.prev)));
  });

  document.querySelectorAll("[data-open-booking]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeNav();
      document.getElementById("visit").scrollIntoView({ behavior: "smooth" });
    });
  });

  prevBookBtn.addEventListener("click", () => {
    const d = DEPTS.find((x) => x.id === selectedId);
    if (d) preselectDepartment(d.name);
  });

  drawerBookBtn.addEventListener("click", () => {
    closeDrawer();
    const d = DEPTS.find((x) => x.id === selectedId);
    if (d) preselectDepartment(d.name);
  });

  wizForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("wiz-name");
    const phoneEl = document.getElementById("wiz-phone");
    if (!nameEl.checkValidity() || !phoneEl.checkValidity()) {
      nameEl.reportValidity();
      phoneEl.reportValidity();
      return;
    }
    const ref = "MPM-2026-" + String(Math.floor(1000 + Math.random() * 9000));
    document.getElementById("ticket-ref").textContent = ref;
    document.getElementById("ticket-name").textContent = nameEl.value.trim();
    document.getElementById("ticket-dept").textContent = wizDept;
    document.getElementById("ticket-when").textContent = `${wizDate.value} · ${wizSlot}`;
    goToStep("done");
  });

  document.getElementById("wiz-reset").addEventListener("click", () => {
    wizForm.reset();
    wizDept = "";
    wizDate.value = today;
    next1.disabled = true;
    hint1.textContent = "Pick one to continue";
    pillsWrap.querySelectorAll(".wiz-pill").forEach((b) => b.classList.remove("active"));
    goToStep(1);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeNav();
    }
  });
})();
