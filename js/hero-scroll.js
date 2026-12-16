/* ==========================================================================
   Hero 240-Frame Scroll-Driven Animation Engine
   ========================================================================== */

(function () {
  const data = window.APPLE_DATA;
  const TOTAL_FRAMES = data.totalFrames; // 240
  const FRAME_DIR = "frames";

  const heroTrack = document.getElementById("hero");
  const canvas = document.getElementById("hero-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });

  const preloadBar = document.getElementById("preload-bar");
  const preloadFill = document.getElementById("preload-fill");

  const introEl = document.getElementById("hero-intro");
  const finaleEl = document.getElementById("hero-finale");
  const calloutsLayer = document.getElementById("hero-callouts");

  const autoplayBtn = document.getElementById("autoplay-btn");
  const autoplayLabel = document.getElementById("autoplay-label");

  const frames = new Array(TOTAL_FRAMES);
  const loadedFlags = new Array(TOTAL_FRAMES).fill(false);
  let loadedCount = 0;

  let targetProgress = 0;
  let currentFrameFloat = 0;
  let lastDrawnFrame = -1;
  let canvasWidth = 0;
  let canvasHeight = 0;

  let isAutoPlaying = false;
  let autoPlayRaf = null;

  function padFrame(index1Based) {
    return String(index1Based).padStart(6, "0");
  }

  function frameSrc(index0Based) {
    return `${FRAME_DIR}/frame_${padFrame(index0Based + 1)}.webp`;
  }

  /* Build DOM nodes for all component callouts once */
  const calloutNodes = data.heroCallouts.map((item) => {
    const el = document.createElement("article");
    el.className = `callout-card ${item.posClass} ${item.featured ? "is-featured" : ""}`;
    el.dataset.id = item.id;
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `
      <div class="callout-dot" aria-hidden="true"></div>
      <div class="callout-body">
        <span class="callout-kicker">${item.kicker}</span>
        <h3 class="callout-title">${item.title}</h3>
        <p class="callout-desc">${item.desc}</p>
        <span class="callout-spec">${item.spec}</span>
      </div>
    `;
    calloutsLayer.appendChild(el);
    return { item, el };
  });

  /* Resize Canvas for crisp HiDPI rendering */
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvasWidth = Math.max(1, Math.floor(rect.width * dpr));
    canvasHeight = Math.max(1, Math.floor(rect.height * dpr));
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    lastDrawnFrame = -1; // force redraw
  }

  /* Nearest loaded frame fallback so scrubbing never blanks out */
  function findNearestLoadedImage(index) {
    if (loadedFlags[index]) return frames[index];
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      if (index - offset >= 0 && loadedFlags[index - offset]) return frames[index - offset];
      if (index + offset < TOTAL_FRAMES && loadedFlags[index + offset]) return frames[index + offset];
    }
    return null;
  }

  function drawFrame(frameIndex) {
    const img = findNearestLoadedImage(frameIndex);
    if (!img || !img.naturalWidth) return;

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const cw = canvasWidth;
    const ch = canvasHeight;

    /* Use contain-safe scaling so the full left-to-right exploded teardown is never clipped */
    const scale = Math.min(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const dx = (cw - drawW) * 0.5;
    const dy = (ch - drawH) * 0.5;

    ctx.drawImage(img, dx, dy, drawW, drawH);
  }

  /* Two-stage concurrent preloader */
  function loadSingleFrame(i) {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        frames[i] = img;
        loadedFlags[i] = true;
        loadedCount++;
        const pct = Math.round((loadedCount / TOTAL_FRAMES) * 100);
        if (preloadFill) preloadFill.style.width = `${pct}%`;
        if (loadedCount === TOTAL_FRAMES && preloadBar) {
          setTimeout(() => preloadBar.classList.add("done"), 300);
        }
        if (i === 0 && lastDrawnFrame === -1) {
          drawFrame(0);
          lastDrawnFrame = 0;
        }
        resolve();
      };
      img.onerror = () => resolve();
      img.src = frameSrc(i);
    });
  }

  async function preloadAllFrames() {
    // Priority key frames first (frame 0 + every 10th frame)
    const priorityIndices = [0];
    for (let i = 10; i < TOTAL_FRAMES; i += 10) priorityIndices.push(i);
    await Promise.all(priorityIndices.map(loadSingleFrame));

    // Remaining frames in batches of 16
    const remaining = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (!loadedFlags[i]) remaining.push(i);
    }
    const BATCH = 16;
    for (let b = 0; b < remaining.length; b += BATCH) {
      const slice = remaining.slice(b, b + BATCH);
      await Promise.all(slice.map(loadSingleFrame));
    }
  }

  /* Compute normalized scroll progress (0..1) inside the sticky hero track */
  function computeScrollProgress() {
    const rect = heroTrack.getBoundingClientRect();
    const scrollableDistance = Math.max(1, heroTrack.offsetHeight - window.innerHeight);
    const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
    return scrolled / scrollableDistance;
  }

  /* Update overlays (Intro, Component Callouts, Finale) */
  function updateOverlays(progress) {
    // Intro fades out smoothly from 0% to 12%
    const introOpacity = Math.max(0, 1 - progress / 0.12);
    introEl.style.opacity = introOpacity.toFixed(3);
    introEl.style.transform = `translateY(${(-progress * 180).toFixed(1)}px)`;
    introEl.style.pointerEvents = introOpacity > 0.15 ? "auto" : "none";

    // Finale fades in smoothly from 87% to 97%
    const finaleOpacity = Math.min(1, Math.max(0, (progress - 0.87) / 0.08));
    finaleEl.style.opacity = finaleOpacity.toFixed(3);
    finaleEl.style.transform = `translateY(${((1 - finaleOpacity) * 24).toFixed(1)}px)`;
    finaleEl.style.pointerEvents = finaleOpacity > 0.3 ? "auto" : "none";
    finaleEl.setAttribute("aria-hidden", finaleOpacity < 0.2 ? "true" : "false");

    // Component Callouts popping in/out
    for (const { item, el } of calloutNodes) {
      const isVisible = progress >= item.startProgress && progress <= item.endProgress;
      if (isVisible) {
        el.classList.add("active");
        el.setAttribute("aria-hidden", "false");
      } else {
        el.classList.remove("active");
        el.setAttribute("aria-hidden", "true");
      }
    }
  }

  /* 60/120fps damped animation loop */
  function renderLoop() {
    const targetFrame = targetProgress * (TOTAL_FRAMES - 1);
    const diff = targetFrame - currentFrameFloat;
    if (Math.abs(diff) < 0.03) {
      currentFrameFloat = targetFrame;
    } else {
      currentFrameFloat += diff * 0.16;
    }

    const frameIdx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(currentFrameFloat)));
    if (frameIdx !== lastDrawnFrame) {
      drawFrame(frameIdx);
      lastDrawnFrame = frameIdx;
    }

    const smoothedProgress = currentFrameFloat / (TOTAL_FRAMES - 1);
    updateOverlays(smoothedProgress);

    requestAnimationFrame(renderLoop);
  }

  function onScroll() {
    targetProgress = computeScrollProgress();
  }

  /* Optional Auto-Play Teardown */
  function stopAutoPlay() {
    if (!isAutoPlaying) return;
    isAutoPlaying = false;
    if (autoPlayRaf) cancelAnimationFrame(autoPlayRaf);
    autoplayBtn.classList.remove("playing");
    autoplayLabel.textContent = "Auto-Play Teardown";
  }

  function startAutoPlay() {
    isAutoPlaying = true;
    autoplayBtn.classList.add("playing");
    autoplayLabel.textContent = "Pause Teardown";

    const trackTop = heroTrack.offsetTop;
    const scrollableDistance = Math.max(1, heroTrack.offsetHeight - window.innerHeight);
    const maxY = trackTop + scrollableDistance;

    // If already near end, restart from top
    if (window.scrollY >= maxY - 20) {
      window.scrollTo(0, trackTop);
    }

    let lastTime = performance.now();
    const speedPxPerSec = scrollableDistance / 11; // ~11s cinematic tour

    function step(now) {
      if (!isAutoPlaying) return;
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      const nextY = window.scrollY + speedPxPerSec * dt;
      if (nextY >= maxY) {
        window.scrollTo(0, maxY);
        stopAutoPlay();
        return;
      }
      window.scrollTo(0, nextY);
      autoPlayRaf = requestAnimationFrame(step);
    }
    autoPlayRaf = requestAnimationFrame(step);
  }

  autoplayBtn.addEventListener("click", () => {
    if (isAutoPlaying) stopAutoPlay();
    else startAutoPlay();
  });

  // Cancel autoplay immediately if user manually interacts with wheel or touch
  window.addEventListener("wheel", stopAutoPlay, { passive: true });
  window.addEventListener("touchstart", stopAutoPlay, { passive: true });

  /* Init */
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    resizeCanvas();
    onScroll();
  });

  resizeCanvas();
  onScroll();
  preloadAllFrames();
  requestAnimationFrame(renderLoop);
})();
