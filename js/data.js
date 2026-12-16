/* ==========================================================================
   MacBook Pro M5 & Apple Lineup Data
   ========================================================================== */

window.APPLE_DATA = {
  totalFrames: 240,

  /* Scroll-synchronized component callouts aligned to the 240-frame teardown */
  heroCallouts: [
    {
      id: "unibody",
      startProgress: 0.13,
      endProgress: 0.28,
      stage: "02 · Aerospace Chassis",
      kicker: "UNIBODY SHELL",
      title: "Champagne-Anodized Aluminum",
      desc: "Milled from a solid block of 100% recycled aerospace-grade aluminum with an ultra-rigid 14.9mm profile.",
      spec: "14.9mm · 100% Recycled",
      posClass: "callout-top-left"
    },
    {
      id: "xdr-stack",
      startProgress: 0.26,
      endProgress: 0.45,
      stage: "03 · Optical Stack",
      kicker: "TANDEM XDR DISPLAY",
      title: "Multi-Layer Optical Diffuser & ProMotion",
      desc: "Dual-layer Liquid Retina XDR panel with 120Hz adaptive refresh, 2,000 nits peak HDR, and nanoscale glass.",
      spec: "16.2\" · 120Hz · 2,000 nits",
      posClass: "callout-bottom-left"
    },
    {
      id: "thermal",
      startProgress: 0.34,
      endProgress: 0.52,
      stage: "03 · Thermal Array",
      kicker: "VAPOR CHAMBER COOLING",
      title: "Copper Heatpipes & Fluid Fans",
      desc: "Precision-brazed copper vapor chamber and dual asymmetric impellers sustain peak M5 clocks in near silence.",
      spec: "0dB Idle · Dual Impeller",
      posClass: "callout-top-left"
    },
    {
      id: "m5-silicon",
      startProgress: 0.44,
      endProgress: 0.67,
      stage: "04 · Apple M5 Silicon",
      kicker: "2NM FLAGSHIP SOC",
      title: "Apple M5 Neural Silicon",
      desc: "16-core CPU, 40-core hardware ray-traced GPU, and 48 TOPS Neural Engine engineered on 2nm architecture.",
      spec: "546 GB/s · 48 TOPS AI",
      posClass: "callout-top-center",
      featured: true
    },
    {
      id: "memory-ssd",
      startProgress: 0.52,
      endProgress: 0.73,
      stage: "04 · Memory & Storage",
      kicker: "UNIFIED MEMORY FABRIC",
      title: "192GB Unified Memory & Gen 5 SSD",
      desc: "High-bandwidth memory sits nanometers from the M5 die alongside encrypted 14.2 GB/s PCIe Gen 5 flash.",
      spec: "Up to 192GB · 14.2 GB/s",
      posClass: "callout-top-right"
    },
    {
      id: "power-audio",
      startProgress: 0.66,
      endProgress: 0.85,
      stage: "05 · Power & Acoustics",
      kicker: "POWER & SPATIAL AUDIO",
      title: "100Wh Solid-State Cell & 6-Speaker Array",
      desc: "Up to 24 hours of wireless endurance paired with force-cancelling woofers for studio-grade Spatial Audio.",
      spec: "24-Hr Battery · 6 Speakers",
      posClass: "callout-bottom-right"
    },
    {
      id: "input-deck",
      startProgress: 0.74,
      endProgress: 0.88,
      stage: "05 · Input Deck",
      kicker: "TACTILE PRECISION",
      title: "Magic Keyboard & Force Touch",
      desc: "Full-height function row with Touch ID and an expansive machined glass haptic trackpad.",
      spec: "Touch ID · Force Touch",
      posClass: "callout-top-right"
    }
  ],

  /* MacBook Lineup (M5, M4, M3 variants) */
  macLineup: [
    {
      id: "mbp-m5",
      badge: "NEW · FLAGSHIP",
      name: "MacBook Pro 14\" & 16\"",
      chip: "M5 / M5 Pro / M5 Max",
      tagline: "2nm neural power in a precision aluminum design.",
      price: 1999,
      artType: "macbook-pro",
      finishes: [
        { name: "Space Black", hex: "#262629", key: "black", image: "images/mbp-14-spaceblack.jpg" },
        { name: "Silver", hex: "#e1e3e6", key: "silver", image: "images/mbp-14-silver.jpg" }
      ],
      specs: [
        "14.2\" or 16.2\" Tandem XDR (2,000 nits)",
        "Up to 16-core CPU · 40-core GPU",
        "Up to 24 hours battery life",
        "3× Thunderbolt 5, HDMI 2.1, MagSafe 3"
      ],
      buyUrl: "https://www.apple.com/shop/buy-mac/macbook-pro",
      configurable: true
    },
    {
      id: "mbp-m4",
      badge: "PRO STANDARD",
      name: "MacBook Pro 14\"",
      chip: "M4 / M4 Pro / M4 Max",
      tagline: "Mind-blowing performance for everyday pro workflows.",
      price: 1599,
      artType: "macbook-pro",
      finishes: [
        { name: "Space Black", hex: "#262629", key: "black", image: "images/mbp-14-spaceblack.jpg" },
        { name: "Silver", hex: "#e1e3e6", key: "silver", image: "images/mbp-14-silver.jpg" }
      ],
      specs: [
        "14.2\" Liquid Retina XDR (1,600 nits)",
        "Up to 14-core CPU · 20-core GPU",
        "Up to 22 hours battery life",
        "3× Thunderbolt 4 / 5, HDMI, SDXC"
      ],
      buyUrl: "https://www.apple.com/shop/buy-mac/macbook-pro/14-inch",
      configurable: false
    },
    {
      id: "mba-m3",
      badge: "ULTRATHIN",
      name: "MacBook Air 13\" & 15\"",
      chip: "Apple M3",
      tagline: "Lean. Mean. M3 machine. Fanless and effortless.",
      price: 1099,
      artType: "macbook-air",
      finishes: [
        { name: "Starlight", hex: "#e7dec9", key: "starlight", image: "images/mba-starlight.jpg" },
        { name: "Midnight", hex: "#252c39", key: "midnight", image: "images/mba-midnight.jpg" },
        { name: "Sky Blue", hex: "#9db4c8", key: "blue", image: "images/mba-skyblue.jpg" },
        { name: "Silver", hex: "#e1e3e6", key: "silver", image: "images/mba-silver.jpg" }
      ],
      specs: [
        "13.6\" or 15.3\" Liquid Retina display",
        "8-core CPU · 10-core GPU · Fanless",
        "Up to 18 hours battery life",
        "2× Thunderbolt, MagSafe 3, 1.24 kg"
      ],
      buyUrl: "https://www.apple.com/shop/buy-mac/macbook-air",
      configurable: false
    }
  ],

  /* Side-by-Side Comparison Data */
  compareModels: [
    {
      name: "MacBook Pro 16\"",
      chip: "Apple M5 Max",
      badge: "New",
      price: "From $1,999",
      cpuGpu: "16-core CPU · 40-core GPU",
      neural: "48 TOPS (2nm)",
      memory: "Up to 192GB (546 GB/s)",
      display: "16.2\" Tandem XDR · 120Hz",
      battery: "Up to 24 hours",
      ports: "3× Thunderbolt 5, HDMI 2.1, SDXC"
    },
    {
      name: "MacBook Pro 14\"",
      chip: "Apple M4 Pro",
      badge: "Popular",
      price: "From $1,599",
      cpuGpu: "14-core CPU · 20-core GPU",
      neural: "38 TOPS (3nm)",
      memory: "Up to 64GB (273 GB/s)",
      display: "14.2\" Liquid Retina XDR · 120Hz",
      battery: "Up to 22 hours",
      ports: "3× Thunderbolt 5, HDMI, SDXC"
    },
    {
      name: "MacBook Air 15\"",
      chip: "Apple M3",
      badge: "Lightest",
      price: "From $1,099",
      cpuGpu: "8-core CPU · 10-core GPU",
      neural: "18 TOPS (3nm)",
      memory: "Up to 24GB (100 GB/s)",
      display: "15.3\" Liquid Retina · 60Hz",
      battery: "Up to 18 hours",
      ports: "2× Thunderbolt / USB 4, MagSafe 3"
    }
  ],

  /* Apple Ecosystem Products */
  ecosystemProducts: [
    {
      id: "ipad-pro-m4",
      category: "ipad",
      badge: "5.1MM THIN",
      name: "iPad Pro",
      chip: "Apple M4",
      tagline: "Ultra Retina XDR Tandem OLED. Impossibly thin and light.",
      price: 999,
      artType: "ipad-pro",
      finishes: [
        { name: "Space Black", hex: "#262629", key: "black", image: "images/ipad-pro-spaceblack.jpg" },
        { name: "Silver", hex: "#e1e3e6", key: "silver", image: "images/ipad-pro-silver.jpg" }
      ],
      specs: ["11\" or 13\" Tandem OLED", "Apple Pencil Pro ready", "Thunderbolt / USB 4"],
      buyUrl: "https://www.apple.com/shop/buy-ipad/ipad-pro"
    },
    {
      id: "ipad-air-m2",
      category: "ipad",
      badge: "VERSATILE",
      name: "iPad Air",
      chip: "Apple M2",
      tagline: "Two sizes. Faster chip. Does it all effortlessly.",
      price: 599,
      artType: "ipad-air",
      finishes: [
        { name: "Starlight", hex: "#e7dec9", key: "starlight", image: "images/ipad-air-starlight.jpg" },
        { name: "Blue", hex: "#9db4c8", key: "blue", image: "images/ipad-air-blue.jpg" },
        { name: "Space Gray", hex: "#76797e", key: "gray", image: "images/ipad-air-gray.jpg" },
        { name: "Purple", hex: "#a99bc9", key: "purple", image: "images/ipad-air-purple.jpg" }
      ],
      specs: ["11\" or 13\" Liquid Retina", "Landscape 12MP Ultra Wide", "Wi-Fi 6E"],
      buyUrl: "https://www.apple.com/shop/buy-ipad/ipad-air"
    },
    {
      id: "airpods-pro-3",
      category: "audio",
      badge: "ADAPTIVE AUDIO",
      name: "AirPods Pro (3rd Gen)",
      chip: "H3 Audio Chip",
      tagline: "2× more Active Noise Cancellation with clinical-grade Hearing Health.",
      price: 249,
      artType: "airpods-pro",
      finishes: [
        { name: "Ceramic White", hex: "#f5f5f7", key: "white", image: "images/airpods-pro-3rd-gen.png" }
      ],
      specs: ["Lossless Audio w/ M5 Mac", "USB-C MagSafe Charging Case", "Up to 30 hrs total listening"],
      buyUrl: "https://www.apple.com/shop/buy-airpods/airpods-pro"
    },
    {
      id: "airpods-max",
      category: "audio",
      badge: "USB-C LOSSLESS",
      name: "AirPods Max",
      chip: "Dual H1 / H2",
      tagline: "Over-ear acoustic perfection machined in anodized aluminum.",
      price: 549,
      artType: "airpods-max",
      finishes: [
        { name: "Starlight", hex: "#e7dec9", key: "starlight", image: "images/airpods-max-starlight.jpg" },
        { name: "Midnight", hex: "#252c39", key: "midnight", image: "images/airpods-max-midnight.jpg" },
        { name: "Orange", hex: "#d9825b", key: "orange", image: "images/airpods-max-orange.jpg" },
        { name: "Blue", hex: "#94adc7", key: "blue", image: "images/airpods-max-blue.jpg" },
        { name: "Purple", hex: "#b3a5cf", key: "purple", image: "images/airpods-max-purple.jpg" }
      ],
      specs: ["Pro-level ANC & Transparency", "Personalized Spatial Audio", "USB-C Lossless Audio"],
      buyUrl: "https://www.apple.com/shop/buy-airpods/airpods-max"
    },
    {
      id: "studio-display",
      category: "display",
      badge: "5K RETINA",
      name: "Apple Studio Display",
      chip: "A13 Bionic",
      tagline: "A bold 27-inch 5K canvas designed for your MacBook Pro M5.",
      price: 1599,
      artType: "studio-display",
      finishes: [
        { name: "Silver Aluminum", hex: "#e1e3e6", key: "silver", image: "images/studio-display.png" }
      ],
      specs: ["27\" 5K Retina (600 nits)", "12MP Center Stage Camera", "6-speaker Spatial Audio"],
      buyUrl: "https://www.apple.com/shop/buy-mac/apple-studio-display"
    }
  ]
};
