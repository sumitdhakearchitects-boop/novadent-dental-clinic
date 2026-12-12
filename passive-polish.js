/* ==========================================================================
   Novadent Sculpted Dental Brush Cursor & Passive Tea/Coffee Polish
   ========================================================================== */

(() => {
  const tilesWrap = document.getElementById("enamel-tiles");
  const enamelStrip = document.getElementById("enamel-strip");
  const enamelLabel = enamelStrip?.querySelector(".enamel-label");
  const toastEl = document.getElementById("secret-toast");
  const toothTrigger = document.getElementById("secret-tooth-trigger");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  function spawnMintBubble(x, y) {
    const b = document.createElement("span");
    b.className = "mint-bubble";
    b.style.left = `${x}px`;
    b.style.top = `${y}px`;
    b.style.setProperty("--dx", `${(Math.random() * 18 - 9).toFixed(1)}px`);
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 560);
  }

  // 1. Build 6 Architectural Porcelain Tooth Tiles (4 gently tea-tinted to scrub clean)
  const initialStains = [0, 1, 0.85, 1, 0.7, 0];
  const tiles = [];
  let announcedClean = false;

  if (tilesWrap) {
    initialStains.forEach((stainVal) => {
      const tile = document.createElement("div");
      tile.className = "enamel-tile";
      tile.style.setProperty("--stain", stainVal);
      if (stainVal === 0) tile.classList.add("is-clean");

      tile.innerHTML = `
        <svg viewBox="0 0 32 36" fill="none" aria-hidden="true">
          <path
            class="tooth-body"
            d="M10 4C5.8 4 3 7.4 3 12C3 17.2 5.4 20.6 6.6 25.8C7.4 29.4 8.6 32 10.6 32C12.4 32 13.3 28.2 14.3 25C14.9 23 15.4 22.3 16 22.3C16.6 22.3 17.1 23 17.7 25C18.7 28.2 19.6 32 21.4 32C23.4 32 24.6 29.4 25.4 25.8C26.6 20.6 29 17.2 29 12C29 7.4 26.2 4 22 4C19.4 4 17.7 5.5 16 5.5C14.3 5.5 12.6 4 10 4Z"
          />
          <path
            class="tooth-stain"
            d="M8.5 10C7 13.5 8 18 11 20.5C14.5 23 19.5 22 22.5 18.5C24.5 16 24.8 11.5 22.5 9.5C19.5 7.5 11.5 7 8.5 10Z"
          />
        </svg>
      `;

      const scrubStep = (amount, clientX, clientY) => {
        const current = parseFloat(tile.style.getPropertyValue("--stain") || "0");
        if (current <= 0) return;

        const next = Math.max(0, current - amount);
        tile.style.setProperty("--stain", next.toFixed(2));
        tile.classList.add("is-scrubbing");
        clearTimeout(tile._scrubTimer);
        tile._scrubTimer = setTimeout(() => tile.classList.remove("is-scrubbing"), 140);

        if (Math.random() < 0.45) {
          spawnMintBubble(clientX, clientY);
        }

        if (next === 0) {
          tile.classList.add("is-clean");
          spawnMintBubble(clientX - 6, clientY - 4);
          spawnMintBubble(clientX + 6, clientY + 2);
          checkAllClean();
        }
      };

      // Works passively by brushing back-and-forth OR tapping on mobile
      tile.addEventListener("mousemove", (e) => {
        const moveDist = Math.hypot(e.movementX || 4, e.movementY || 4);
        const delta = Math.min(0.28, Math.max(0.06, moveDist * 0.012));
        scrubStep(delta, e.clientX, e.clientY);
      });

      tile.addEventListener("click", (e) => {
        scrubStep(0.55, e.clientX, e.clientY);
      });

      tiles.push(tile);
      tilesWrap.appendChild(tile);
    });
  }

  function checkAllClean() {
    if (announcedClean) return;
    const allClean = tiles.every((t) => parseFloat(t.style.getPropertyValue("--stain") || "0") <= 0);
    if (allClean) {
      announcedClean = true;
      enamelStrip?.classList.add("is-gleaming");
      if (enamelLabel) enamelLabel.textContent = "✦ Gleaming Smile";
      showToast("✦ Spotless — Dr. Devyani approves of that gentle brushing.");
    }
  }

  // Gentle emblem shimmer on click
  toothTrigger?.addEventListener("click", (e) => {
    e.preventDefault();
    toothTrigger.classList.add("pulse-spark");
    setTimeout(() => toothTrigger.classList.remove("pulse-spark"), 260);
    const rect = toothTrigger.getBoundingClientRect();
    spawnMintBubble(rect.left + rect.width / 2, rect.top + 8);
  });
})();
