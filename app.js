/* ==========================================================================
   Novadent Dental Clinic — Interactive Logic & Concierge Experience
   ========================================================================== */

const TREATMENTS = [
  {
    id: "rct",
    category: "restorative",
    tag: "Endodontics",
    duration: "30 to 45 min",
    comfortTag: "Gentle Numbing & Quiet Rotary",
    title: "Painless Root Canal Therapy",
    shortPromise: "Save natural teeth comfortably without lingering ache",
    summary:
      "Calm rotary endodontic care designed to save natural teeth and relieve deep toothaches without discomfort.",
    bookingName: "Painless Root Canal Therapy",
    steps: [
      "Digital radiograph assessment and gentle topical numbing gel",
      "Precision rotary cleaning with quiet instruments",
      "Biocompatible sealing and protective crown planning",
    ],
    comfort:
      "We wait until complete numbness is confirmed and check in throughout so most patients relax comfortably.",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 12C14.5 12 10 17 10 24C10 31.5 14 36.5 16 44C17.2 48.5 19 52 22 52C24.8 52 26 46 27.5 41.5C28.5 38.5 30 37.5 32 37.5C34 37.5 35.5 38.5 36.5 41.5C38 46 39.2 52 42 52C45 52 46.8 48.5 48 44C50 36.5 54 31.5 54 24C54 17 49.5 12 43 12C39 12 36 14.5 32 14.5C28 14.5 25 12 21 12Z" stroke="#FAF7F2" stroke-width="2" stroke-linejoin="round"/>
      <path d="M25 24C25 29 22.5 38 22 47" stroke="#C49A5B" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 3"/>
      <path d="M39 24C39 29 41.5 38 42 47" stroke="#C49A5B" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 3"/>
      <circle cx="32" cy="22" r="4" fill="rgba(92,225,184,0.35)" stroke="#5CE1B8" stroke-width="1.6"/>
    </svg>`,
  },
  {
    id: "implants",
    category: "restorative",
    tag: "Implants & Crowns",
    duration: "Ceramic · Zirconia · PFM",
    comfortTag: "Natural Bite Match",
    title: "Dental Implants, Crowns & Dentures",
    shortPromise: "Permanent implants, bridges & tailored crowns",
    summary:
      "Permanent implants, ceramic, zirconia or PFM crowns, fixed bridges, and comfortable dentures matched to your bite.",
    bookingName: "Dental Implants, Crowns & Dentures",
    steps: [
      "Detailed bite and bone evaluation with digital radiographs",
      "Transparent guidance on ceramic, zirconia, PFM, or implants",
      "Natural shade matching and smooth bite calibration",
    ],
    comfort:
      "Careful planning and honest material guidance tailored to your chewing comfort and budget.",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 13C16 13 14 17 14 21C14 25.5 17 28 22 28H42C47 28 50 25.5 50 21C50 17 48 13 44 13C39.5 13 36.5 15 32 15C27.5 15 24.5 13 20 13Z" fill="rgba(250,247,242,0.14)" stroke="#FAF7F2" stroke-width="2"/>
      <rect x="26" y="28" width="12" height="6" rx="1.5" stroke="#C49A5B" stroke-width="1.8"/>
      <path d="M25 34H39L36 53H28L25 34Z" stroke="#5CE1B8" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M26 39H38M27 44H37M27.5 49H36.5" stroke="#C49A5B" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: "whitening",
    category: "cosmetic",
    tag: "Cosmetic & Hygiene",
    duration: "35 to 45 min",
    comfortTag: "Gentle on Sensitivity",
    title: "Scaling, Polishing & Whitening",
    shortPromise: "Lift coffee & tea stains while refreshing gums",
    summary:
      "Gentle ultrasonic tartar removal and brightening care that lifts coffee, tea, and everyday stains naturally.",
    bookingName: "Scaling, Polishing & Teeth Whitening",
    steps: [
      "Warm water ultrasonic scaling to refresh gums",
      "Smooth stain polishing for a silky enamel feel",
      "Brightening care tailored to your natural shade and sensitivity",
    ],
    comfort:
      "A soothing mineral finish leaves teeth bright and comfortable, never chalky or overly sensitive.",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 16C16.5 16 13 20.5 13 26.5C13 33 17 37.5 18.8 44C19.8 47.6 21 50 23.5 50C26 50 27 45 28.4 41.2C29.4 38.6 30.6 37.8 32 37.8C33.4 37.8 34.6 38.6 35.6 41.2C37 45 38 50 40.5 50C43 50 44.2 47.6 45.2 44C47 37.5 51 33 51 26.5C51 20.5 47.5 16 42 16C38.5 16 35.5 18 32 18C28.5 18 25.5 16 22 16Z" stroke="#FAF7F2" stroke-width="2"/>
      <path d="M47 10L48.6 14.4L53 16L48.6 17.6L47 22L45.4 17.6L41 16L45.4 14.4L47 10Z" fill="#C49A5B"/>
      <path d="M16 11L16.9 13.5L19.5 14.4L16.9 15.3L16 17.8L15.1 15.3L12.5 14.4L15.1 13.5L16 11Z" fill="#5CE1B8"/>
    </svg>`,
  },
  {
    id: "bonding",
    category: "cosmetic",
    tag: "Cosmetic",
    duration: "30 to 40 min",
    comfortTag: "Minimally Invasive",
    title: "Cosmetic Bonding & Smile Makeovers",
    shortPromise: "Seamless natural repair for chips & gaps",
    summary:
      "Natural shade composite fillings, gap closure, and chip repair using conservative aesthetic bonding.",
    bookingName: "Cosmetic Bonding & Smile Makeovers",
    steps: [
      "Conservative tooth preparation preserving healthy enamel",
      "Accurate shade mapping in natural daylight",
      "Fine polishing for a seamless, natural luster",
    ],
    comfort:
      "Quick, comfortable aesthetic refinements designed to enhance your natural smile without over treatment.",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 27C18 36 25 40 32 40C39 40 46 36 52 27" stroke="#C49A5B" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="18" y="20" width="8" height="12" rx="3" stroke="#FAF7F2" stroke-width="1.8"/>
      <rect x="28" y="19" width="8" height="14" rx="3" fill="rgba(92,225,184,0.22)" stroke="#5CE1B8" stroke-width="1.8"/>
      <rect x="38" y="20" width="8" height="12" rx="3" stroke="#FAF7F2" stroke-width="1.8"/>
    </svg>`,
  },
  {
    id: "ortho",
    category: "cosmetic",
    tag: "Orthodontics",
    duration: "Custom Timeline",
    comfortTag: "Braces & Clear Aligners",
    title: "Braces & Clear Aligners",
    shortPromise: "Balanced bite alignment for teens & adults",
    summary:
      "Structured orthodontic care for teens and adults to gently align crowded teeth and balance your bite.",
    bookingName: "Orthodontics (Braces & Aligners)",
    steps: [
      "Bite and alignment assessment with clear timeline",
      "Choice of modern braces or discreet clear aligners",
      "Regular, unhurried adjustment visits in Kothrud",
    ],
    comfort:
      "Predictable, gentle orthodontic care explained clearly at every milestone.",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 34C18 22 46 22 52 34" stroke="#C49A5B" stroke-width="2" stroke-linecap="round"/>
      <rect x="17" y="26" width="8" height="12" rx="2.5" stroke="#FAF7F2" stroke-width="1.8"/>
      <rect x="28" y="24" width="8" height="13" rx="2.5" stroke="#5CE1B8" stroke-width="1.8"/>
      <rect x="39" y="26" width="8" height="12" rx="2.5" stroke="#FAF7F2" stroke-width="1.8"/>
      <circle cx="21" cy="32" r="1.5" fill="#C49A5B"/>
      <circle cx="32" cy="30.5" r="1.5" fill="#C49A5B"/>
      <circle cx="43" cy="32" r="1.5" fill="#C49A5B"/>
    </svg>`,
  },
  {
    id: "pediatric",
    category: "family",
    tag: "Family & Kids",
    duration: "25 min",
    comfortTag: "Tell · Show · Do",
    title: "Gentle Pediatric Dentistry",
    shortPromise: "Calm checkups, sealants & happy little visits",
    summary:
      "Warm, relaxed visits for children including preventive sealants, gentle fillings, and joyful lifelong habits.",
    bookingName: "Gentle Pediatric Dentistry",
    steps: [
      "Friendly Tell, Show & Do introduction at your child's pace",
      "Gentle cavity prevention, fluoride varnish & sealants",
      "Practical brushing and nutrition tips for parents",
    ],
    comfort:
      "No rushing and no scary surprises. We earn every child's trust before picking up an instrument.",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 10L49 17V31C49 42.5 41.5 50.5 32 54C22.5 50.5 15 42.5 15 31V17L32 10Z" fill="rgba(92,225,184,0.12)" stroke="#5CE1B8" stroke-width="2" stroke-linejoin="round"/>
      <path d="M25 25C25 22 27.5 20 30 20C31.2 20 32 20.8 32 20.8C32 20.8 32.8 20 34 20C36.5 20 39 22 39 25C39 29 36.5 32 35.8 36C35.3 38.5 34.4 40 33.4 40C32.4 40 32.3 37.5 32 37.5C31.7 37.5 31.6 40 30.6 40C29.6 40 28.7 38.5 28.2 36C27.5 32 25 29 25 25Z" stroke="#FAF7F2" stroke-width="1.8"/>
    </svg>`,
  },
  {
    id: "extractions",
    category: "restorative",
    tag: "Oral Surgery & Urgent",
    duration: "30 to 45 min",
    comfortTag: "Digital Scan Guided",
    title: "Wisdom Tooth & Emergency Care",
    shortPromise: "Urgent toothache relief & gentle extractions",
    summary:
      "Prompt relief for sudden toothaches, swelling, and safe, gentle simple or impacted wisdom tooth extractions.",
    bookingName: "Wisdom Tooth, Extractions & Emergency Care",
    steps: [
      "Digital radiograph to map exact root and wisdom tooth position",
      "Gentle extraction under thorough local anesthesia",
      "Clear recovery instructions and direct follow up support",
    ],
    comfort:
      "Clear guidance before we begin so even nervous wisdom tooth patients feel calm and safe.",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="13" y="13" width="38" height="38" rx="8" stroke="rgba(250,247,242,0.35)" stroke-width="1.6" stroke-dasharray="4 3"/>
      <path d="M24 20C19.5 20 17 23.5 17 28C17 32.5 19.8 35.5 21 40.5C21.8 43.8 23 46 25 46C27 46 27.8 42 28.8 39.2C29.5 37 30.6 36.5 32 36.5C33.4 36.5 34.5 37 35.2 39.2C36.2 42 37 46 39 46C41 46 42.2 43.8 43 40.5C44.2 35.5 47 32.5 47 28C47 23.5 44.5 20 40 20C37.2 20 34.8 21.6 32 21.6C29.2 21.6 26.8 20 24 20Z" stroke="#FAF7F2" stroke-width="1.9"/>
      <path d="M41 18L47 12M47 12H42M47 12V17" stroke="#C49A5B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: "guards",
    category: "family",
    tag: "Preventive",
    duration: "20 min Impression",
    comfortTag: "Slim Custom Fit",
    title: "Checkups, Sealants & Mouth Guards",
    shortPromise: "Routine exams, sealants & tailored mouth guards",
    summary:
      "Comprehensive checkups, gum care, preventive sealants, and custom sports or night grinding guards.",
    bookingName: "Custom Mouth Guards",
    steps: [
      "Thorough exam of teeth, gums, bite & existing crowns",
      "Precision impression for slim, breathable mouth guards",
      "Preventive plan to catch small issues early",
    ],
    comfort:
      "Tailored guards relieve morning jaw tension and protect teeth without feeling bulky.",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 38C13 24 21 16 32 16C43 16 51 24 51 38C51 42 47.5 44.5 44 43C39 40.8 36 39 32 39C28 39 25 40.8 20 43C16.5 44.5 13 42 13 38Z" fill="rgba(196,154,91,0.16)" stroke="#C49A5B" stroke-width="2"/>
      <path d="M20 32C24 27 40 27 44 32" stroke="#5CE1B8" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="32" cy="24" r="2.2" fill="#FAF7F2"/>
    </svg>`,
  },
];

const CARE_FINDER_MAP = {
  pain: {
    label: "Recommended Visit · Gentle Relief Consult",
    title: "Toothache, Swelling or Cold Sensitivity",
    desc: "Dr. Devyani will examine the tooth with a digital scan to pinpoint whether a natural filling, wisdom tooth care, or painless root canal will bring calm, lasting relief.",
    duration: "30 to 45 mins",
    priority: "Urgent relief slots available",
    treatment: "Painless Root Canal Therapy",
  },
  bright: {
    label: "Recommended Visit · Refresh & Brighten",
    title: "Ultrasonic Cleaning, Bonding & Smile Whitening",
    desc: "Ideal if it has been over 6 months since your last polish, or you want safe teeth whitening or cosmetic bonding for chips and gaps.",
    duration: "40 mins",
    priority: "No recovery downtime",
    treatment: "Scaling, Polishing & Teeth Whitening",
  },
  missing: {
    label: "Recommended Visit · Restorative Consultation",
    title: "Dental Implant, Zirconia Crown or Bridge Assessment",
    desc: "We assess your bite and explain ceramic, zirconia, PFM crowns, fixed bridges, dentures, or permanent implants in clear, simple terms.",
    duration: "30 mins",
    priority: "Custom smile plan",
    treatment: "Dental Implants, Crowns & Dentures",
  },
  kids: {
    label: "Recommended Visit · Happy Little Smiles",
    title: "Calm Pediatric Checkup & Prevention",
    desc: "A gentle, unhurried introduction for kids to check cavity risk, apply preventive sealants, and build positive habits without clinic anxiety.",
    duration: "25 mins",
    priority: "Paced for children",
    treatment: "Gentle Pediatric Dentistry",
  },
  guard: {
    label: "Recommended Visit · Enamel Protection",
    title: "Custom Night Guard or Sports Mouth Guard",
    desc: "If you wake up with jaw tightness, clench during work, or play contact sports, a slim custom guard shields your enamel effortlessly.",
    duration: "20 mins impression",
    priority: "Slim & breathable fit",
    treatment: "Custom Mouth Guards",
  },
};

let activeFilter = "all";
let activeTreatmentId = TREATMENTS[0].id;

function getFilteredTreatments() {
  return activeFilter === "all"
    ? TREATMENTS
    : TREATMENTS.filter((item) => item.category === activeFilter);
}

function updateClinicStatus() {
  const pill = document.getElementById("clinic-status-pill");
  const textEl = document.getElementById("clinic-status-text");
  if (!pill || !textEl) return;

  try {
    const now = new Date();
    const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    const ist = new Date(istString);
    const day = ist.getDay();
    const minutes = ist.getHours() * 60 + ist.getMinutes();

    const isMorning = minutes >= 600 && minutes < 840;
    const isEvening = minutes >= 1020 && minutes < 1200;

    if (day === 0) {
      pill.classList.add("is-closed");
      textEl.textContent = "Sunday: By Appointment · Call +91 78209 48994 · Kothrud, Pune";
    } else if (isMorning || isEvening) {
      pill.classList.remove("is-closed");
      textEl.textContent = isMorning
        ? "Open Now until 2:00 PM · Kothrud, Pune"
        : "Open Now until 8:00 PM · Kothrud, Pune";
    } else if (minutes < 600) {
      pill.classList.add("is-closed");
      textEl.textContent = "Opens Today at 10:00 AM · Kothrud, Pune";
    } else if (minutes >= 840 && minutes < 1020) {
      pill.classList.add("is-closed");
      textEl.textContent = "Afternoon Break · Reopens Today at 5:00 PM";
    } else {
      pill.classList.add("is-closed");
      textEl.textContent = "Closed for Tonight · Opens 10:00 AM · Kothrud, Pune";
    }
  } catch {
    textEl.textContent = "Kothrud, Pune · Mon to Sat, 10 AM to 2 PM & 5 to 8 PM";
  }
}

function renderTreatmentsAtelier() {
  const ledger = document.getElementById("treatment-ledger");
  const stage = document.getElementById("treatment-stage");
  if (!ledger || !stage) return;

  const list = getFilteredTreatments();
  if (!list.some((t) => t.id === activeTreatmentId)) {
    activeTreatmentId = list[0]?.id;
  }

  ledger.innerHTML = list
    .map((item, idx) => {
      const isActive = item.id === activeTreatmentId;
      const num = String(idx + 1).padStart(2, "0");
      return `
        <button
          type="button"
          class="ledger-item ${isActive ? "is-active" : ""}"
          data-treatment-id="${item.id}"
          role="option"
          aria-selected="${isActive}"
        >
          <div class="li-left">
            <span class="li-num">${num}</span>
            <div class="li-text">
              <span class="li-title">${item.title}</span>
              <span class="li-meta">${item.tag} · ${item.shortPromise}</span>
            </div>
          </div>
          <span class="li-arrow" aria-hidden="true">→</span>
        </button>
      `;
    })
    .join("");

  const currentIdx = list.findIndex((t) => t.id === activeTreatmentId);
  const current = list[currentIdx] || list[0];
  if (!current) return;

  const waUrl = `https://wa.me/917820948994?text=${encodeURIComponent(
    `Hello Dr. Devyani / Novadent Dental Clinic, I would like to know more about ${current.title}.`
  )}`;

  stage.innerHTML = `
    <div class="stage-fade">
      <div class="stage-top">
        <div class="stage-pills">
          <span class="stage-chip stage-chip-gold">${current.tag}</span>
          <span class="stage-chip">⏱ ${current.duration}</span>
          <span class="stage-chip">✦ ${current.comfortTag}</span>
        </div>
        <div class="stage-nav">
          <button type="button" class="stage-nav-btn" id="stage-prev-btn" aria-label="Previous treatment">‹</button>
          <button type="button" class="stage-nav-btn" id="stage-next-btn" aria-label="Next treatment">›</button>
        </div>
      </div>

      <div class="stage-hero">
        <div class="stage-illustration" aria-hidden="true">${current.svg}</div>
        <div>
          <h3 class="stage-title">${current.title}</h3>
          <p class="stage-summary">${current.summary}</p>
        </div>
      </div>

      <div class="stage-journey">
        <span class="stage-subhead">Your Visit Guide</span>
        <ol class="stage-steps">
          ${current.steps
            .map(
              (step, i) => `
              <li>
                <span class="step-badge">${i + 1}</span>
                <span>${step}</span>
              </li>
            `
            )
            .join("")}
        </ol>
      </div>

      <div class="stage-comfort">
        <strong>Dr. Devyani’s Comfort Note:</strong> ${current.comfort}
      </div>

      <div class="stage-actions">
        <button type="button" class="btn btn-gold" id="stage-book-btn">
          Book This Treatment
        </button>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-light">
          Ask on WhatsApp
        </a>
      </div>
    </div>
  `;

  document.getElementById("stage-book-btn")?.addEventListener("click", () => {
    openBookingModal(current.bookingName);
  });

  document.getElementById("stage-prev-btn")?.addEventListener("click", () => {
    const prev = list[(currentIdx - 1 + list.length) % list.length];
    activeTreatmentId = prev.id;
    renderTreatmentsAtelier();
    document.querySelector(".ledger-item.is-active")?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  });

  document.getElementById("stage-next-btn")?.addEventListener("click", () => {
    const next = list[(currentIdx + 1) % list.length];
    activeTreatmentId = next.id;
    renderTreatmentsAtelier();
    document.querySelector(".ledger-item.is-active")?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  });
}

function renderCareFinder(symptomKey) {
  const card = document.getElementById("finder-result-card");
  const data = CARE_FINDER_MAP[symptomKey];
  if (!card || !data) return;

  card.innerHTML = `
    <span class="fc-rec-label">${data.label}</span>
    <h3>${data.title}</h3>
    <p>${data.desc}</p>
    <div class="finder-meta">
      <span class="finder-pill">⏱ Typical Visit: ${data.duration}</span>
      <span class="finder-pill">✦ ${data.priority}</span>
    </div>
    <button type="button" class="btn btn-gold" id="finder-book-btn">
      Book This Consultation
    </button>
  `;

  document.getElementById("finder-book-btn").addEventListener("click", () => {
    openBookingModal(data.treatment);
  });
}

function openBookingModal(preselectTreatment) {
  const modal = document.getElementById("booking-modal");
  const select = document.getElementById("bk-treatment");
  const dateInput = document.getElementById("bk-date");
  const form = document.getElementById("booking-form");
  const confirm = document.getElementById("booking-confirmation");

  if (preselectTreatment && select) {
    select.value = preselectTreatment;
  }

  if (dateInput && !dateInput.value) {
    const today = new Date();
    if (today.getDay() === 0) today.setDate(today.getDate() + 1);
    dateInput.value = today.toISOString().split("T")[0];
    dateInput.min = new Date().toISOString().split("T")[0];
  }

  form.hidden = false;
  confirm.hidden = true;
  modal.hidden = false;
}

function closeModal(modalId) {
  const el = document.getElementById(modalId);
  if (el) el.hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  updateClinicStatus();

  // Render Treatments Atelier & Filter Tabs
  renderTreatmentsAtelier();
  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderTreatmentsAtelier();
    });
  });

  const ledger = document.getElementById("treatment-ledger");
  ledger?.addEventListener("click", (e) => {
    const item = e.target.closest("[data-treatment-id]");
    if (item && item.dataset.treatmentId !== activeTreatmentId) {
      activeTreatmentId = item.dataset.treatmentId;
      renderTreatmentsAtelier();
    }
  });

  // Smooth desktop hover preview on ledger items without hijacking scroll
  ledger?.addEventListener("mouseover", (e) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const item = e.target.closest("[data-treatment-id]");
    if (item && item.dataset.treatmentId !== activeTreatmentId) {
      activeTreatmentId = item.dataset.treatmentId;
      renderTreatmentsAtelier();
    }
  });

  // Interactive Care Finder
  renderCareFinder("pain");
  document.getElementById("symptom-chips")?.addEventListener("click", (e) => {
    const chip = e.target.closest(".symptom-chip");
    if (!chip) return;
    document.querySelectorAll(".symptom-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderCareFinder(chip.dataset.symptom);
  });

  // Open Booking Triggers
  document.querySelectorAll(".open-booking-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mobileNav = document.getElementById("mobile-nav");
      if (mobileNav && !mobileNav.hidden) mobileNav.hidden = true;
      openBookingModal();
    });
  });

  // Modal Close Buttons & Backdrop Click
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });

  // Booking Form Submission -> WhatsApp Concierge Prep
  const bookingForm = document.getElementById("booking-form");
  const bookingConf = document.getElementById("booking-confirmation");
  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("bk-name").value.trim();
    const phone = document.getElementById("bk-phone").value.trim();
    const treatment = document.getElementById("bk-treatment").value;
    const date = document.getElementById("bk-date").value;
    const session =
      document.querySelector('input[name="session"]:checked')?.value ||
      "Morning (10:00 AM to 2:00 PM)";
    const notes = document.getElementById("bk-notes").value.trim();

    document.getElementById("conf-name").textContent = name;
    document.getElementById("conf-summary").textContent =
      `We have prepared your request for ${treatment} on ${date} during the ${session} slot at Novadent Dental Clinic, Kothrud.`;

    const waLines = [
      `Hello Dr. Devyani / Novadent Dental Clinic,`,
      `I would like to request an appointment:`,
      `• Patient: ${name}`,
      `• Phone: ${phone}`,
      `• Treatment: ${treatment}`,
      `• Preferred Date: ${date}`,
      `• Session: ${session}`,
      notes ? `• Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    document.getElementById("conf-whatsapp").href =
      `https://wa.me/917820948994?text=${encodeURIComponent(waLines)}`;

    bookingForm.hidden = true;
    bookingConf.hidden = false;
  });

  document.getElementById("conf-reset")?.addEventListener("click", () => {
    bookingForm.reset();
    bookingForm.hidden = false;
    bookingConf.hidden = true;
  });

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  menuBtn?.addEventListener("click", () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    menuBtn.setAttribute("aria-expanded", String(isHidden));
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll Reveal Observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Mobile Dock Active Section Highlighting
  const dockLinks = Array.from(document.querySelectorAll(".mobile-dock [data-section]"));
  if ("IntersectionObserver" in window && dockLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            dockLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px" }
    );
    dockLinks.forEach((link) => {
      const target = document.getElementById(link.dataset.section);
      if (target) sectionObserver.observe(target);
    });
  }
});

window.NovadentUI = {
  openBookingModal,
};
