/* ==========================================================================
   Main Application Logic — Lineup, Configurator, Bag, Glass Navbar
   ========================================================================== */

(function () {
  const data = window.APPLE_DATA;
  const renderArt = window.renderProductArt;

  /* ---------------- Navbar Adaptive Glass & Mobile Menu ---------------- */
  const navbar = document.getElementById("navbar");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileLinks = Array.from(document.querySelectorAll(".mobile-link"));

  function updateNavbarTheme() {
    const scrollY = window.scrollY;
    navbar.classList.toggle("scrolled", scrollY > 24);

    // Switch glass tint when navbar sits over light sections
    const lightSections = Array.from(document.querySelectorAll(".section-light, .section-light-alt"));
    const navMidY = 26;
    const overLight = lightSections.some((sec) => {
      const r = sec.getBoundingClientRect();
      return r.top <= navMidY && r.bottom >= navMidY;
    });
    navbar.classList.toggle("on-light", overLight);
  }

  window.addEventListener("scroll", updateNavbarTheme, { passive: true });
  updateNavbarTheme();

  function toggleMobileMenu(forceClose = false) {
    const isOpen = forceClose ? false : !mobileDrawer.classList.contains("open");
    mobileDrawer.classList.toggle("open", isOpen);
    mobileMenuBtn.classList.toggle("open", isOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  }

  mobileMenuBtn.addEventListener("click", () => toggleMobileMenu());
  mobileLinks.forEach((link) => link.addEventListener("click", () => toggleMobileMenu(true)));

  /* Active section observer for nav links */
  const trackedSections = ["hero", "architecture", "lineup", "compare", "ecosystem"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((lnk) => {
            lnk.classList.toggle("active", lnk.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );
  trackedSections.forEach((sec) => navObserver.observe(sec));

  /* ---------------- Reveal & Benchmark Animations ---------------- */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const benchContainer = document.getElementById("benchmark-bars");
  if (benchContainer) {
    const benchObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            benchContainer.querySelectorAll(".bench-fill").forEach((bar) => {
              bar.style.width = bar.dataset.width;
            });
            benchObserver.unobserve(benchContainer);
          }
        });
      },
      { threshold: 0.3 }
    );
    benchObserver.observe(benchContainer);
  }

  /* ---------------- Toast Utility ---------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  /* ---------------- Shopping Bag State ---------------- */
  const bag = [];
  const bagBackdrop = document.getElementById("bag-drawer-backdrop");
  const closeBagBtn = document.getElementById("close-bag-btn");
  const bagItemsEl = document.getElementById("bag-items");
  const bagSubtotalEl = document.getElementById("bag-subtotal");
  const checkoutBtn = document.getElementById("checkout-btn");

  function formatCurrency(val) {
    return `$${val.toLocaleString("en-US")}`;
  }

  function openBag() {
    bagBackdrop.classList.add("open");
    bagBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeBag() {
    bagBackdrop.classList.remove("open");
    bagBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderBag() {
    if (bag.length === 0) {
      bagItemsEl.innerHTML = `
        <div class="bag-empty">
          <p>Your bag is currently empty.</p>
          <span>Explore MacBook Pro M5, iPad Pro, and AirPods to add items.</span>
        </div>
      `;
      bagSubtotalEl.textContent = "$0";
      return;
    }

    let subtotal = 0;
    bagItemsEl.innerHTML = bag
      .map((item, idx) => {
        subtotal += item.price * item.qty;
        return `
          <div class="bag-item">
            <div class="bag-item-art">${renderArt(item.artType, item.finishKey)}</div>
            <div class="bag-item-info">
              <h4>${item.name}</h4>
              <p>${item.details}</p>
              <div class="bag-item-controls">
                <div class="qty-box">
                  <button type="button" class="qty-btn" data-action="dec" data-idx="${idx}" aria-label="Decrease quantity">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" class="qty-btn" data-action="inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <span class="bag-item-price">${formatCurrency(item.price * item.qty)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    bagSubtotalEl.textContent = formatCurrency(subtotal);
  }

  function addToBag(item) {
    const existing = bag.find(
      (x) => x.name === item.name && x.details === item.details
    );
    if (existing) existing.qty += 1;
    else bag.push({ ...item, qty: 1 });
    renderBag();
    showToast(`Added ${item.name} to your bag.`);
  }

  bagItemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".qty-btn");
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const action = btn.dataset.action;
    if (!bag[idx]) return;
    if (action === "inc") bag[idx].qty += 1;
    else {
      bag[idx].qty -= 1;
      if (bag[idx].qty <= 0) bag.splice(idx, 1);
    }
    renderBag();
  });

  closeBagBtn.addEventListener("click", closeBag);
  bagBackdrop.addEventListener("click", (e) => {
    if (e.target === bagBackdrop) closeBag();
  });
  checkoutBtn.addEventListener("click", () => {
    if (bag.length === 0) {
      showToast("Add an Apple product to your bag first.");
      return;
    }
    const total = bag.reduce((s, i) => s + i.price * i.qty, 0);
    bag.length = 0;
    renderBag();
    closeBag();
    showToast(`Order confirmed (${formatCurrency(total)}) — Free next-day Apple delivery.`);
  });
  renderBag();

  /* ---------------- Render Product Cards Helper ---------------- */
  function createProductCardHTML(prod) {
    const defaultFinish = prod.finishes[0];
    const renderProductVisual = (finish) =>
      finish.image
        ? `<img class="product-photo" src="${finish.image}" alt="${prod.name} in ${finish.name}" loading="lazy" decoding="async">`
        : renderArt(prod.artType, finish.key);
    const swatchesHTML = prod.finishes
      .map(
        (fin, idx) => `
          <button
            type="button"
            class="swatch-btn ${idx === 0 ? "active" : ""}"
            style="--swatch:${fin.hex}"
            data-finish-key="${fin.key}"
            data-finish-name="${fin.name}"
            data-image-src="${fin.image || ""}"
            title="${fin.name}"
            aria-label="${fin.name}"
          ></button>
        `
      )
      .join("");

    const specsHTML = prod.specs.map((s) => `<li>${s}</li>`).join("");

    return `
      <article class="product-card reveal visible" data-product-id="${prod.id}" data-category="${prod.category || "mac"}">
        <div class="product-card-top">
          <span class="product-badge ${prod.id === "mbp-m5" ? "gold-badge" : ""}">${prod.badge}</span>
          <div class="product-art-stage product-art-stage--${prod.artType}${defaultFinish.image ? " product-art-stage--photo" : ""}" data-art-type="${prod.artType}">
            ${renderProductVisual(defaultFinish)}
          </div>
          <div class="swatch-row" aria-label="Available finishes">
            ${swatchesHTML}
          </div>
          <span class="finish-caption">${defaultFinish.name}</span>
        </div>

        <div class="product-card-body">
          <div class="product-chip-label">${prod.chip}</div>
          <h3 class="product-name">${prod.name}</h3>
          <p class="product-tagline">${prod.tagline}</p>
          <ul class="product-spec-list">${specsHTML}</ul>
        </div>

        <div class="product-card-footer">
          <div class="product-price">From ${formatCurrency(prod.price)}</div>
          <div class="product-card-actions">
            ${
              prod.configurable
                ? `<button type="button" class="btn-dark open-config-btn">Configure</button>`
                : `<a href="${prod.buyUrl || "https://www.apple.com/"}" class="btn-dark buy-now-btn" target="_blank" rel="noopener noreferrer">Buy Now</a>`
            }
          </div>
        </div>
      </article>
    `;
  }

  /* Bind Swatches & Card Actions */
  function bindProductGridEvents(container, productList) {
    container.addEventListener("click", (e) => {
      const swatch = e.target.closest(".swatch-btn");
      if (swatch) {
        const card = swatch.closest(".product-card");
        const stage = card.querySelector(".product-art-stage");
        const caption = card.querySelector(".finish-caption");
        card.querySelectorAll(".swatch-btn").forEach((s) => s.classList.remove("active"));
        swatch.classList.add("active");
        stage.innerHTML = swatch.dataset.imageSrc
          ? `<img class="product-photo" src="${swatch.dataset.imageSrc}" alt="${card.querySelector(".product-name").textContent} in ${swatch.dataset.finishName}" loading="lazy" decoding="async">`
          : renderArt(stage.dataset.artType, swatch.dataset.finishKey);
        caption.textContent = swatch.dataset.finishName;
        return;
      }

      if (e.target.closest(".open-config-btn")) {
        openConfigModal();
        return;
      }
    });
  }

  /* ---------------- Render Mac Lineup (M5, M4, M3) ---------------- */
  const macGrid = document.getElementById("mac-lineup-grid");
  macGrid.innerHTML = data.macLineup.map(createProductCardHTML).join("");
  bindProductGridEvents(macGrid, data.macLineup);

  /* ---------------- Render Comparison Table ---------------- */
  const compareTable = document.getElementById("compare-table");
  const rows = [
    { label: "Apple Silicon", key: "chip" },
    { label: "CPU & GPU", key: "cpuGpu" },
    { label: "Neural Engine", key: "neural" },
    { label: "Unified Memory", key: "memory" },
    { label: "Display", key: "display" },
    { label: "Battery Life", key: "battery" },
    { label: "Connectivity", key: "ports" }
  ];

  compareTable.innerHTML = `
    <div class="compare-grid-header">
      <div class="compare-row-label"></div>
      ${data.compareModels
        .map(
          (m, idx) => `
          <div class="compare-col-head ${idx === 0 ? "featured-col" : ""}">
            <span class="compare-pill ${idx === 0 ? "gold-badge" : ""}">${m.badge}</span>
            <h3>${m.name}</h3>
            <p class="compare-price">${m.price}</p>
          </div>
        `
        )
        .join("")}
    </div>
    ${rows
      .map(
        (r) => `
        <div class="compare-grid-row">
          <div class="compare-row-label">${r.label}</div>
          ${data.compareModels
            .map((m, idx) => `<div class="compare-cell ${idx === 0 ? "featured-col" : ""}">${m[r.key]}</div>`)
            .join("")}
        </div>
      `
      )
      .join("")}
  `;

  /* ---------------- Render Ecosystem Grid & Filter Pills ---------------- */
  const ecosystemGrid = document.getElementById("ecosystem-grid");
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));

  function renderEcosystem(filter = "all") {
    const items =
      filter === "all"
        ? data.ecosystemProducts
        : data.ecosystemProducts.filter((p) => p.category === filter);
    ecosystemGrid.innerHTML = items.map(createProductCardHTML).join("");
  }

  renderEcosystem("all");
  bindProductGridEvents(ecosystemGrid, data.ecosystemProducts);

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderEcosystem(pill.dataset.filter);
    });
  });

  /* ---------------- MacBook Pro M5 Configurator Modal ---------------- */
  const configModal = document.getElementById("config-modal");
  const closeConfigBtn = document.getElementById("close-config-modal");
  const configArtPreview = document.getElementById("config-art-preview");
  const configTotalPriceEl = document.getElementById("config-total-price");
  const configAddBagBtn = document.getElementById("config-add-bag");

  const configState = {
    basePrice: 1999,
    size: { value: "14-inch", price: 0 },
    finish: { value: "Space Black", image: "images/mbp-14-spaceblack.jpg" },
    chip: { value: "M5 (12-core)", price: 0 },
    memory: { value: "24GB", price: 0 },
    storage: { value: "1TB", price: 0 }
  };

  function updateConfiguratorUI() {
    const total =
      configState.basePrice +
      configState.size.price +
      configState.chip.price +
      configState.memory.price +
      configState.storage.price;

    configTotalPriceEl.textContent = formatCurrency(total);
    configArtPreview.innerHTML = `
      <img
        class="config-product-photo"
        src="${configState.finish.image}"
        alt="MacBook Pro M5 in ${configState.finish.value}"
        decoding="async"
      >
    `;
    configAddBagBtn.href =
      configState.size.value === "16-inch"
        ? "https://www.apple.com/shop/buy-mac/macbook-pro/16-inch"
        : "https://www.apple.com/shop/buy-mac/macbook-pro/14-inch";
  }

  function openConfigModal() {
    updateConfiguratorUI();
    configModal.classList.add("open");
    configModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeConfigModal() {
    configModal.classList.remove("open");
    configModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  configModal.addEventListener("click", (e) => {
    if (e.target === configModal) {
      closeConfigModal();
      return;
    }
    const pill = e.target.closest(".choice-pill");
    if (!pill) return;
    const row = pill.closest(".choice-row");
    const group = row.dataset.group;
    row.querySelectorAll(".choice-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");

    if (group === "finish") {
      configState.finish = {
        value: pill.dataset.value,
        image: pill.dataset.imageSrc
      };
    } else {
      configState[group] = {
        value: pill.dataset.value,
        price: Number(pill.dataset.price || 0)
      };
    }
    updateConfiguratorUI();
  });

  configAddBagBtn.addEventListener("click", () => {
    closeConfigModal();
  });

  closeConfigBtn.addEventListener("click", closeConfigModal);

  // Open configurator triggers across page
  ["hero-buy-btn", "finale-buy-btn", "banner-buy-btn", "mobile-buy-btn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", () => {
        toggleMobileMenu(true);
        openConfigModal();
      });
    }
  });

  document.querySelectorAll(".open-config-link").forEach((lnk) => {
    lnk.addEventListener("click", (e) => {
      e.preventDefault();
      openConfigModal();
    });
  });

  // Escape key closes modals/drawers
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeConfigModal();
      closeBag();
      toggleMobileMenu(true);
    }
  });
})();
