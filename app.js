/* ==========================================================================
   Novadent Dental Clinic — Interactive Logic & Concierge Experience
   ========================================================================== */

const TREATMENTS = [
  {
    id: "rct",
    category: "restorative",
    tag: "Restorative",
    icon: "✦",
    title: "Painless Root Canal Therapy",
    summary:
      "Calm, rotary endodontic care designed to save natural teeth and relieve deep toothaches without discomfort.",
    bookingName: "Painless Root Canal Therapy",
    steps: [
      "Digital X-ray assessment & gentle topical numbing gel",
      "Precision rotary cleaning with silent instruments",
      "Biocompatible sealing & protective crown planning",
    ],
    comfort:
      "We wait until complete numbness is confirmed and check in throughout — most patients relax comfortably.",
  },
  {
    id: "implants",
    category: "restorative",
    tag: "Restorative",
    icon: "◈",
    title: "Dental Implants & Bridges",
    summary:
      "Permanent, natural-looking tooth replacements engineered for comfortable chewing and lifelong facial harmony.",
    bookingName: "Dental Implants & Bridges",
    steps: [
      "Detailed bite & bone density evaluation",
      "Gentle placement with tailored healing guidance",
      "Shade-matched ceramic crown for seamless aesthetics",
    ],
    comfort:
      "Minimally invasive planning keeps post-visit soreness mild, with clear step-by-step recovery support.",
  },
  {
    id: "whitening",
    category: "cosmetic",
    tag: "Cosmetic",
    icon: "✧",
    title: "Ultrasonic Scaling & Whitening",
    summary:
      "Gentle tartar removal and enamel-safe brightening that lifts coffee, tea, and everyday stains naturally.",
    bookingName: "Scaling & Teeth Whitening",
    steps: [
      "Warm-water ultrasonic scaling to refresh gums",
      "Smooth stain polishing for a silky enamel feel",
      "Sensitivity-safe brightening tailored to your natural shade",
    ],
    comfort:
      "Desensitizing mineral finish leaves teeth bright and comfortable — never chalky or overly sensitive.",
  },
  {
    id: "crowns",
    category: "cosmetic",
    tag: "Cosmetic",
    icon: "◇",
    title: "Crowns, Fillings & Smile Care",
    summary:
      "Tooth-colored composite fillings and precision zirconia crowns crafted to blend invisibly with your smile.",
    bookingName: "Crowns & Cosmetic Smile Care",
    steps: [
      "Conservative tooth preparation preserving healthy enamel",
      "Accurate shade mapping in natural daylight",
      "Smooth bite calibration so every chew feels natural",
    ],
    comfort:
      "Zero dark metal margins — only biocompatible, luminous restorations customized to your face.",
  },
  {
    id: "pediatric",
    category: "family",
    tag: "Family & Kids",
    icon: "❋",
    title: "Gentle Pediatric Dentistry",
    summary:
      "Warm, fear-free visits for children — building lifelong dental confidence through patience and playful care.",
    bookingName: "Pediatric Dentistry",
    steps: [
      "Friendly 'tell-show-do' introduction at your child's pace",
      "Gentle cavity prevention, fluoride varnish & sealants",
      "Practical brushing & nutrition tips for parents",
    ],
    comfort:
      "No rushing and no scary surprises — we earn every little patient's trust before picking up an instrument.",
  },
  {
    id: "guards",
    category: "family",
    tag: "Family & Kids",
    icon: "◎",
    title: "Extractions & Custom Guards",
    summary:
      "Atraumatic tooth extractions and custom-fitted night or sports mouth guards to protect enamel and jaw comfort.",
    bookingName: "Extractions & Custom Mouth Guards",
    steps: [
      "Careful imaging and gentle pressure-free extraction technique",
      "Precision impression for slim, breathable custom guards",
      "Clear aftercare instructions with direct follow-up access",
    ],
    comfort:
      "Tailored guards relieve morning jaw tension and protect teeth without feeling bulky.",
  },
];

const CARE_FINDER_MAP = {
  pain: {
    label: "Recommended Visit · Gentle Relief Consult",
    title: "Toothache, Swelling or Cold Sensitivity",
    desc: "Dr. Devyani will examine the tooth with a quick X-ray to pinpoint whether a simple tooth-colored filling or painless root canal will bring calm, lasting relief.",
    duration: "30 – 45 mins",
    priority: "Same-day relief slots prioritized",
    treatment: "Painless Root Canal Therapy",
  },
  bright: {
    label: "Recommended Visit · Refresh & Brighten",
    title: "Ultrasonic Cleaning & Smile Whitening",
    desc: "Ideal if it has been over 6 months since your last polish or you want a naturally brighter smile for daily confidence or an upcoming celebration.",
    duration: "40 mins",
    priority: "Zero-downtime visit",
    treatment: "Scaling & Teeth Whitening",
  },
  missing: {
    label: "Recommended Visit · Restorative Consultation",
    title: "Dental Implant, Crown or Bridge Assessment",
    desc: "We assess your bite and adjacent teeth to map out a durable, natural-looking restoration — explaining zirconia crown, bridge, and implant options transparently.",
    duration: "30 mins",
    priority: "Custom smile plan",
    treatment: "Dental Implants & Bridges",
  },
  kids: {
    label: "Recommended Visit · Happy Little Smiles",
    title: "Fear-Free Pediatric Checkup & Prevention",
    desc: "A gentle, unhurried introduction for kids to count teeth, check cavity risk, and build positive habits without clinic anxiety.",
    duration: "25 mins",
    priority: "Parent-friendly pacing",
    treatment: "Pediatric Dentistry",
  },
  guard: {
    label: "Recommended Visit · Enamel Protection",
    title: "Custom Night Guard or Sports Mouth Guard",
    desc: "If you wake up with jaw tightness, clench during work, or play contact sports, a slim custom-fitted guard shields your enamel effortlessly.",
    duration: "20 mins impression",
    priority: "Slim & breathable fit",
    treatment: "Extractions & Custom Mouth Guards",
  },
};

function updateClinicStatus() {
  const pill = document.getElementById("clinic-status-pill");
  const textEl = document.getElementById("clinic-status-text");
  if (!pill || !textEl) return;

  try {
    const now = new Date();
    const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    const ist = new Date(istString);
    const day = ist.getDay(); // 0 = Sun
    const minutes = ist.getHours() * 60 + ist.getMinutes();

    const isMorning = minutes >= 600 && minutes < 840; // 10:00 - 14:00
    const isEvening = minutes >= 1020 && minutes < 1200; // 17:00 - 20:00

    if (day === 0) {
      pill.classList.add("is-closed");
      textEl.textContent = "Closed Today (Sunday) · Opens Mon 10:00 AM · Kothrud, Pune";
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
    textEl.textContent = "Kothrud, Pune · Mon–Sat 10 AM–2 PM & 5–8 PM";
  }
}

function renderTreatments(filter = "all") {
  const grid = document.getElementById("treatments-grid");
  if (!grid) return;

  const list =
    filter === "all"
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === filter);

  grid.innerHTML = list
    .map(
      (item) => `
      <article class="treatment-card">
        <div>
          <div class="tc-top">
            <div class="tc-icon" aria-hidden="true">${item.icon}</div>
            <span class="tc-tag">${item.tag}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </div>
        <button type="button" class="tc-action" data-treatment-id="${item.id}">
          Explore care details →
        </button>
      </article>
    `
    )
    .join("");
}

function openTreatmentModal(id) {
  const item = TREATMENTS.find((t) => t.id === id);
  if (!item) return;

  document.getElementById("tm-category").textContent = item.tag;
  document.getElementById("tm-title").textContent = item.title;
  document.getElementById("tm-desc").textContent = item.summary;
  document.getElementById("tm-comfort").textContent = item.comfort;
  document.getElementById("tm-steps").innerHTML = item.steps
    .map((s) => `<li>${s}</li>`)
    .join("");

  const bookBtn = document.getElementById("tm-book-btn");
  bookBtn.onclick = () => {
    closeModal("treatment-modal");
    openBookingModal(item.bookingName);
  };

  document.getElementById("treatment-modal").hidden = false;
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
  // Year & clinic live status
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  updateClinicStatus();

  // Render Treatments & Filter Tabs
  renderTreatments("all");
  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderTreatments(btn.dataset.filter);
    });
  });

  // Delegate treatment modal click
  document.getElementById("treatments-grid")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-treatment-id]");
    if (btn) openTreatmentModal(btn.dataset.treatmentId);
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
      "Morning (10:00 AM – 2:00 PM)";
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
});

// Expose helper for game.js
window.NovadentUI = {
  openBookingModal,
};
