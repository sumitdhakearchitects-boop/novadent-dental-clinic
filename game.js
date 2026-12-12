/* ==========================================================================
   NovaSpark: Enamel Defender — Hidden Easter Egg Mini-Game
   Unlock via:
   1. Clicking the NovaDent Tooth Emblem in the navbar 5 times
   2. Typing "smile" anywhere on the page
   3. Double-clicking the tiny ✦ sparkle in the footer
   ========================================================================== */

(() => {
  const triggerBtn = document.getElementById("secret-tooth-trigger");
  const footerHintBtn = document.getElementById("secret-footer-hint");
  const toastEl = document.getElementById("secret-toast");
  const gameModal = document.getElementById("game-modal");
  const canvas = document.getElementById("nova-game-canvas");

  if (!gameModal || !canvas) return;

  const ctx = canvas.getContext("2d");
  const overlay = document.getElementById("game-overlay");
  const startCard = document.getElementById("overlay-start");
  const gameOverCard = document.getElementById("overlay-gameover");
  const hudScore = document.getElementById("hud-score");
  const hudCombo = document.getElementById("hud-combo");
  const hudBest = document.getElementById("hud-best");
  const hudLives = document.getElementById("hud-lives");
  const muteBtn = document.getElementById("game-mute-btn");

  const BEST_KEY = "novadent_enamel_defender_best";
  let bestScore = Number(localStorage.getItem(BEST_KEY) || 0);
  hudBest.textContent = bestScore;

  // Easter Egg Discovery State
  let clickCount = 0;
  let clickResetTimer = null;
  let toastTimer = null;
  let typedBuffer = "";

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // Trigger 1: 5 clicks on Tooth Emblem
  triggerBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    clickCount += 1;
    triggerBtn.classList.add("pulse-spark");
    setTimeout(() => triggerBtn.classList.remove("pulse-spark"), 220);

    clearTimeout(clickResetTimer);
    clickResetTimer = setTimeout(() => {
      clickCount = 0;
    }, 4000);

    if (clickCount === 2) {
      showToast("✦ Did that tooth just sparkle?");
    } else if (clickCount === 3) {
      showToast("✦ 3/5 — Something hidden is waking up...");
    } else if (clickCount === 4) {
      showToast("✦ One more tap to enter the Secret Lounge!");
    } else if (clickCount >= 5) {
      clickCount = 0;
      openGameModal();
    }
  });

  // Trigger 2: Typing "smile" anywhere
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (e.key === "Escape" && !gameModal.hidden) {
      closeGameModal();
      return;
    }

    if (e.key.length === 1) {
      typedBuffer = (typedBuffer + e.key.toLowerCase()).slice(-5);
      if (typedBuffer === "smile") {
        typedBuffer = "";
        openGameModal();
      }
    }
  });

  // Trigger 3: Footer subtle sparkle clue (1st click hints, 2nd quick click opens)
  let footerClicks = 0;
  let footerTimer = null;
  footerHintBtn?.addEventListener("click", () => {
    footerClicks += 1;
    clearTimeout(footerTimer);
    footerTimer = setTimeout(() => (footerClicks = 0), 1800);
    if (footerClicks === 1) {
      showToast("Psst! Tap the header tooth 5×, type 'smile', or tap ✦ again!");
    } else if (footerClicks >= 2) {
      footerClicks = 0;
      openGameModal();
    }
  });

  // Synthesized Web Audio Effects (no external files)
  let audioCtx = null;
  let muted = false;

  function playTone(freq, duration = 0.08, type = "sine", vol = 0.08) {
    if (muted) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Ignore audio restrictions
    }
  }

  muteBtn?.addEventListener("click", () => {
    muted = !muted;
    muteBtn.textContent = muted ? "🔇" : "🔊";
  });

  // Game State
  let running = false;
  let rafId = null;
  let score = 0;
  let combo = 1;
  let lives = 3;
  let shieldTimer = 0;
  let spawnTimer = 0;
  let elapsed = 0;
  let lastTs = 0;

  const paddle = {
    x: canvas.width / 2,
    y: canvas.height - 62,
    w: 94,
    h: 18,
    targetX: canvas.width / 2,
  };

  const keys = { left: false, right: false };
  let items = [];
  let particles = [];

  const VILLAINS = [
    { kind: "sugar", emoji: "👾", label: "Sugar Bug", color: "#ff758f", pts: 15, r: 16 },
    { kind: "candy", emoji: "🍬", label: "Sticky Candy", color: "#ffb703", pts: 20, r: 16 },
    { kind: "acid", emoji: "🧪", label: "Acid Drop", color: "#b5e48c", pts: 25, r: 15 },
  ];

  const POWERUPS = [
    { kind: "mint", emoji: "🌿", label: "Mint Burst", color: "#5ce1b8", pts: 35, r: 16 },
    { kind: "shield", emoji: "🛡️", label: "Fluoride Shield", color: "#c49a5b", pts: 25, r: 16 },
  ];

  function openGameModal() {
    gameModal.hidden = false;
    overlay.hidden = false;
    startCard.hidden = false;
    gameOverCard.hidden = true;
    drawStaticBackdrop();
    showToast("✦ Secret Arcade Unlocked: NovaSpark!");
  }

  function closeGameModal() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    gameModal.hidden = true;
  }

  document.getElementById("game-close-btn")?.addEventListener("click", closeGameModal);
  gameModal.addEventListener("click", (e) => {
    if (e.target === gameModal) closeGameModal();
  });

  function startGame() {
    running = true;
    score = 0;
    combo = 1;
    lives = 3;
    shieldTimer = 0;
    spawnTimer = 0.35;
    elapsed = 0;
    items = [];
    particles = [];
    paddle.x = canvas.width / 2;
    paddle.targetX = canvas.width / 2;

    overlay.hidden = true;
    startCard.hidden = true;
    gameOverCard.hidden = true;
    updateHud();
    playTone(523.25, 0.12, "triangle", 0.08);
    lastTs = performance.now();
    rafId = requestAnimationFrame(loop);
  }

  document.getElementById("game-start-btn")?.addEventListener("click", startGame);
  document.getElementById("game-restart-btn")?.addEventListener("click", startGame);
  document.getElementById("game-book-btn")?.addEventListener("click", () => {
    closeGameModal();
    window.NovadentUI?.openBookingModal("Scaling & Teeth Whitening");
  });

  // Controls
  document.addEventListener("keydown", (e) => {
    if (!running) return;
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keys.left = true;
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keys.right = true;
  });

  document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keys.left = false;
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keys.right = false;
  });

  function movePointer(clientX) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    paddle.targetX = (clientX - rect.left) * scaleX;
  }

  canvas.addEventListener("mousemove", (e) => {
    if (running) movePointer(e.clientX);
  });

  canvas.addEventListener(
    "touchmove",
    (e) => {
      if (!running || !e.touches[0]) return;
      e.preventDefault();
      movePointer(e.touches[0].clientX);
    },
    { passive: false }
  );

  canvas.addEventListener("touchstart", (e) => {
    if (running && e.touches[0]) movePointer(e.touches[0].clientX);
  });

  function updateHud() {
    hudScore.textContent = score;
    hudCombo.textContent = `${combo}×`;
    hudBest.textContent = Math.max(bestScore, score);
    hudLives.textContent = lives > 0 ? "🦷".repeat(lives) : "💔";
  }

  function spawnBurst(x, y, color, count = 10) {
    for (let i = 0; i < count; i += 1) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 65 + Math.random() * 110;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.45,
        maxLife: 0.45,
        color,
        r: 2.5 + Math.random() * 2.5,
      });
    }
  }

  function spawnItem() {
    const isPowerup = Math.random() < 0.16;
    const pool = isPowerup ? POWERUPS : VILLAINS;
    const template = pool[Math.floor(Math.random() * pool.length)];
    const speedBase = 125 + Math.min(elapsed * 4.5, 190);
    items.push({
      ...template,
      isPowerup,
      x: 28 + Math.random() * (canvas.width - 56),
      y: -22,
      vy: speedBase + Math.random() * 45,
      wobble: Math.random() * Math.PI * 2,
    });
  }

  function endGame() {
    running = false;
    cancelAnimationFrame(rafId);

    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem(BEST_KEY, String(bestScore));
    }
    updateHud();

    let rank = "Gentle Brusher";
    let perk = "Tip: Brush twice daily & visit Dr. Devyani every 6 months!";
    if (score >= 450) {
      rank = "Golden Enamel Guardian ✦";
      perk = "Legendary brush reflexes! Show this score at Novadent Kothrud for a VIP smile high-five!";
    } else if (score >= 220) {
      rank = "Cavity Crusader!";
      perk = "Impressive defense! Your enamel game is spotless.";
    } else if (score >= 90) {
      rank = "Sparkle Defender";
      perk = "Nice sweeping! Watch out for sticky candies next round.";
    }

    document.getElementById("go-rank-title").textContent = rank;
    document.getElementById("go-score-line").textContent = `Final Score: ${score} · Best: ${bestScore}`;
    document.getElementById("go-perk-text").textContent = perk;

    overlay.hidden = false;
    startCard.hidden = true;
    gameOverCard.hidden = false;
    playTone(240, 0.25, "sawtooth", 0.06);
  }

  function update(dt) {
    elapsed += dt;
    if (shieldTimer > 0) shieldTimer = Math.max(0, shieldTimer - dt);

    // Keyboard movement overrides pointer target smoothly
    const keySpeed = 420;
    if (keys.left) paddle.targetX -= keySpeed * dt;
    if (keys.right) paddle.targetX += keySpeed * dt;

    const halfW = paddle.w / 2;
    paddle.targetX = Math.max(halfW + 8, Math.min(canvas.width - halfW - 8, paddle.targetX));
    paddle.x += (paddle.targetX - paddle.x) * Math.min(1, dt * 18);

    // Spawning gets crisper over time
    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnItem();
      spawnTimer = Math.max(0.32, 0.92 - elapsed * 0.012);
    }

    // Update falling items
    for (let i = items.length - 1; i >= 0; i -= 1) {
      const it = items[i];
      it.y += it.vy * dt;
      it.wobble += dt * 4;
      const drawX = it.x + Math.sin(it.wobble) * 8;

      // Brush collision
      const hitY = it.y + it.r >= paddle.y - 6 && it.y - it.r <= paddle.y + paddle.h;
      const hitX = drawX >= paddle.x - halfW - 10 && drawX <= paddle.x + halfW + 10;

      if (hitY && hitX) {
        if (it.isPowerup) {
          if (it.kind === "shield") {
            shieldTimer = 5.5;
            if (lives < 3) lives += 1;
            score += it.pts * combo;
            playTone(784, 0.14, "triangle", 0.09);
          } else if (it.kind === "mint") {
            score += it.pts * combo;
            // Clear all active villains!
            items.forEach((other, idx) => {
              if (idx !== i && !other.isPowerup) {
                score += 10;
                spawnBurst(other.x, other.y, "#5ce1b8", 6);
              }
            });
            items = items.filter((other, idx) => idx === i || other.isPowerup);
            playTone(659.25, 0.14, "sine", 0.09);
          }
          spawnBurst(drawX, paddle.y, it.color, 14);
        } else {
          score += it.pts * combo;
          combo = Math.min(6, combo + 1);
          spawnBurst(drawX, paddle.y, it.color, 10);
          playTone(440 + combo * 55, 0.07, "sine", 0.07);
        }
        items.splice(i, 1);
        updateHud();
        continue;
      }

      // Reached bottom tooth arch
      if (it.y > canvas.height - 34) {
        if (!it.isPowerup) {
          if (shieldTimer > 0) {
            spawnBurst(drawX, canvas.height - 34, "#c49a5b", 8);
            playTone(520, 0.06, "triangle", 0.05);
          } else {
            lives -= 1;
            combo = 1;
            spawnBurst(drawX, canvas.height - 30, "#ff5c77", 12);
            playTone(190, 0.16, "sawtooth", 0.07);
            updateHud();
            if (lives <= 0) {
              items.splice(i, 1);
              endGame();
              return;
            }
          }
        }
        items.splice(i, 1);
      }
    }

    // Update particles
    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
  }

  function drawStaticBackdrop() {
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "#0b201c");
    grad.addColorStop(1, "#123831");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle sparkle stars
    ctx.fillStyle = "rgba(196, 154, 91, 0.18)";
    for (let i = 0; i < 18; i += 1) {
      const sx = ((i * 79) % (canvas.width - 40)) + 20;
      const sy = ((i * 53) % (canvas.height - 120)) + 20;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Enamel teeth row along bottom
    const toothCount = 7;
    const toothW = canvas.width / toothCount;
    for (let i = 0; i < toothCount; i += 1) {
      const tx = i * toothW + 5;
      const ty = canvas.height - 26;
      const tw = toothW - 10;
      ctx.fillStyle = shieldTimer > 0 ? "#f8e8c8" : "#faf7f2";
      ctx.beginPath();
      ctx.roundRect(tx, ty, tw, 28, [12, 12, 4, 4]);
      ctx.fill();
    }

    if (shieldTimer > 0) {
      ctx.strokeStyle = "#c49a5b";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, canvas.height - 31);
      ctx.lineTo(canvas.width, canvas.height - 31);
      ctx.stroke();
    }
  }

  function draw() {
    drawStaticBackdrop();

    // Sonic Brush Paddle
    const px = paddle.x - paddle.w / 2;
    const py = paddle.y;

    // Bristle glow
    ctx.fillStyle = shieldTimer > 0 ? "rgba(196, 154, 91, 0.28)" : "rgba(92, 225, 184, 0.22)";
    ctx.beginPath();
    ctx.roundRect(px - 6, py - 8, paddle.w + 12, paddle.h + 10, 14);
    ctx.fill();

    // Brush bristles top
    ctx.fillStyle = "#5ce1b8";
    ctx.beginPath();
    ctx.roundRect(px + 8, py - 5, paddle.w - 16, 7, 4);
    ctx.fill();

    // Brush handle base
    ctx.fillStyle = "#faf7f2";
    ctx.beginPath();
    ctx.roundRect(px, py + 2, paddle.w, paddle.h - 2, 10);
    ctx.fill();

    ctx.fillStyle = "#c49a5b";
    ctx.font = "bold 9px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("NOVADENT SONIC", paddle.x, py + 13);

    // Falling items
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    items.forEach((it) => {
      const drawX = it.x + Math.sin(it.wobble) * 8;
      ctx.fillStyle = it.isPowerup ? "rgba(92, 225, 184, 0.18)" : "rgba(255, 117, 143, 0.14)";
      ctx.beginPath();
      ctx.arc(drawX, it.y, it.r + 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = "22px sans-serif";
      ctx.fillText(it.emoji, drawX, it.y + 1);
    });

    // Particles
    particles.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function loop(ts) {
    if (!running) return;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    update(dt);
    if (running) {
      draw();
      rafId = requestAnimationFrame(loop);
    }
  }
})();
