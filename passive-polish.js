/* ==========================================================================
   Novadent Passive Micro-Interaction & Editorial Aura Cursor
   Zero popups, zero game UI — purely ambient polish as you browse.
   ========================================================================== */

(() => {
  const toastEl = document.getElementById("secret-toast");
  const counterEl = document.getElementById("polish-counter");
  const toothTrigger = document.getElementById("secret-tooth-trigger");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
  }

  function spawnMote(x, y, symbol = "✦") {
    const el = document.createElement("span");
    el.className = "sparkle-mote";
    el.textContent = symbol;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 660);
  }

  // 1. Passive "Gentle Polish" Spots integrated into editorial eyebrows
  const eyebrowTargets = [
    document.querySelector(".hero .status-pill"),
    document.querySelector("#philosophy .philosophy-content .eyebrow"),
    document.querySelector("#treatments .eyebrow"),
    document.querySelector("#care-finder .eyebrow"),
    document.querySelector("#doctor .eyebrow"),
    document.querySelector("#visit .eyebrow"),
  ].filter(Boolean);

  let polishedCount = 0;
  const totalSpots = eyebrowTargets.length;

  if (counterEl) {
    counterEl.textContent = `✦ 0/${totalSpots}`;
  }

  eyebrowTargets.forEach((anchor) => {
    const spot = document.createElement("span");
    spot.className = "polish-spot";
    spot.textContent = "✧";
    spot.setAttribute("aria-hidden", "true");
    spot.title = "Hover gently to polish";

    const polish = (e) => {
      if (spot.classList.contains("is-polished")) return;
      spot.classList.add("is-polished");
      spot.textContent = "✦";
      polishedCount += 1;

      const rect = spot.getBoundingClientRect();
      const cx = e?.clientX || rect.left + rect.width / 2;
      const cy = e?.clientY || rect.top + rect.height / 2;
      spawnMote(cx - 8, cy - 6, "✦");
      spawnMote(cx + 8, cy + 4, "✧");

      if (counterEl) {
        counterEl.textContent = `✦ ${polishedCount}/${totalSpots}`;
        if (polishedCount === totalSpots) {
          counterEl.classList.add("is-complete");
        }
      }

      if (polishedCount === totalSpots) {
        showToast("✦ Spotless — You gently polished every corner of Novadent.");
      }
    };

    spot.addEventListener("mouseenter", polish);
    spot.addEventListener("click", polish);
    anchor.insertAdjacentElement("afterend", spot);
  });

  // Gentle emblem shimmer on click (no game popup)
  toothTrigger?.addEventListener("click", (e) => {
    e.preventDefault();
    toothTrigger.classList.add("pulse-spark");
    setTimeout(() => toothTrigger.classList.remove("pulse-spark"), 260);
    const rect = toothTrigger.getBoundingClientRect();
    spawnMote(rect.left + rect.width / 2, rect.top + 6, "✦");
  });

  // 2. Editorial Aura Ring Cursor (fine desktop pointers only)
  const finePointer =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const dot = document.getElementById("nova-cursor-dot");
  const ring = document.getElementById("nova-cursor-ring");

  if (finePointer && dot && ring) {
    document.body.classList.add("has-nova-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastMoteTime = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      // Subtle micro-sparkle when gliding over hero or interactive cards
      const now = performance.now();
      if (now - lastMoteTime > 180 && e.target.closest(".hero-visual, .treatment-card, .portrait-frame")) {
        lastMoteTime = now;
        spawnMote(mouseX, mouseY, "·");
      }

      const interactive = e.target.closest("a, button, .treatment-card, .symptom-chip, .polish-spot, input, select, textarea");
      dot.classList.toggle("is-hovering", Boolean(interactive));
      ring.classList.toggle("is-hovering", Boolean(interactive));
    });

    document.addEventListener("mousedown", () => ring.classList.add("is-pressed"));
    document.addEventListener("mouseup", () => ring.classList.remove("is-pressed"));

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);
  }
})();
