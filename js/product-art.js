/* ==========================================================================
   Studio-Lit SVG Hardware Artwork Generator
   ========================================================================== */

window.renderProductArt = function renderProductArt(type, finishKey = "gold") {
  const palettes = {
    gold: { body1: "#f0dcc0", body2: "#c7a169", edge: "#fff2dc", deck: "#d9bc8c", accent: "#f3c98b" },
    starlight: { body1: "#f3ecdf", body2: "#cec2ac", edge: "#faf6ee", deck: "#ded3be", accent: "#e7dec9" },
    black: { body1: "#3a3a40", body2: "#161619", edge: "#5c5c64", deck: "#222226", accent: "#a3a3ad" },
    midnight: { body1: "#323b4c", body2: "#151a24", edge: "#4e5b73", deck: "#1d2432", accent: "#7b91b5" },
    silver: { body1: "#f1f2f5", body2: "#b9bcc4", edge: "#ffffff", deck: "#d5d7dd", accent: "#d8dce6" },
    gray: { body1: "#9ea2a9", body2: "#5d6066", edge: "#c3c7ce", deck: "#767a81", accent: "#b0b4bc" },
    blue: { body1: "#bccfe0", body2: "#7994ad", edge: "#e2edf7", deck: "#9ab3c9", accent: "#8cb0d1" },
    orange: { body1: "#efb293", body2: "#b5613c", edge: "#ffd9c4", deck: "#d6815c", accent: "#e89872" },
    white: { body1: "#ffffff", body2: "#d8dade", edge: "#ffffff", deck: "#eceef2", accent: "#d1d5de" }
  };

  const p = palettes[finishKey] || palettes.gold;
  const uid = `${type}-${finishKey}-${Math.random().toString(36).slice(2, 7)}`;

  if (type === "macbook-pro" || type === "macbook-air") {
    const isAir = type === "macbook-air";
    const bezel = isAir ? "10" : "8";
    const glowStop = isAir ? "#5897ff" : "#e8a848";
    const glowStop2 = isAir ? "#a66cff" : "#7a3b08";
    return `
      <svg class="hardware-svg" viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="lid-${uid}" x1="40" y1="18" x2="320" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${p.body1}"/>
            <stop offset="100%" stop-color="${p.body2}"/>
          </linearGradient>
          <linearGradient id="screen-${uid}" x1="65" y1="26" x2="295" y2="155" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#14100b"/>
            <stop offset="45%" stop-color="${glowStop}" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="${glowStop2}"/>
          </linearGradient>
          <linearGradient id="base-${uid}" x1="20" y1="168" x2="340" y2="188" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${p.edge}"/>
            <stop offset="50%" stop-color="${p.deck}"/>
            <stop offset="100%" stop-color="${p.body2}"/>
          </linearGradient>
          <radialGradient id="shadow-${uid}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(0,0,0,0.36)"/>
            <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
          </radialGradient>
        </defs>
        <ellipse cx="180" cy="194" rx="145" ry="12" fill="url(#shadow-${uid})"/>
        <!-- Lid Shell -->
        <rect x="54" y="18" width="252" height="150" rx="${bezel}" fill="url(#lid-${uid})" stroke="${p.edge}" stroke-width="1.2"/>
        <!-- Black Glass Bezel -->
        <rect x="60" y="24" width="240" height="138" rx="6" fill="#09090b"/>
        <!-- Wallpaper Display -->
        <rect x="65" y="29" width="230" height="128" rx="4" fill="url(#screen-${uid})"/>
        <!-- Abstract Silk Wave inside screen -->
        <path d="M65 118 C115 72, 180 140, 295 62 L295 157 L65 157 Z" fill="rgba(255,255,255,0.12)"/>
        <path d="M65 135 C130 95, 205 148, 295 95 L295 157 L65 157 Z" fill="rgba(0,0,0,0.28)"/>
        <!-- Notch (Pro) or Camera -->
        ${isAir
          ? `<rect x="166" y="29" width="28" height="5" rx="2" fill="#09090b"/>`
          : `<rect x="164" y="29" width="32" height="6" rx="2" fill="#09090b"/>`
        }
        <!-- Keyboard Base -->
        <path d="M24 168 H336 L344 176 C345 181 340 185 332 185 H28 C20 185 15 181 16 176 Z" fill="url(#base-${uid})" stroke="${p.edge}" stroke-width="0.9"/>
        <!-- Thumb Indent -->
        <rect x="155" y="168" width="50" height="3.5" rx="1.75" fill="rgba(0,0,0,0.28)"/>
      </svg>
    `;
  }

  if (type === "ipad-pro" || type === "ipad-air") {
    const isPro = type === "ipad-pro";
    return `
      <svg class="hardware-svg" viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ip-body-${uid}" x1="70" y1="22" x2="290" y2="188" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${p.body1}"/>
            <stop offset="100%" stop-color="${p.body2}"/>
          </linearGradient>
          <linearGradient id="ip-scr-${uid}" x1="84" y1="30" x2="276" y2="178" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${isPro ? '#18130d' : '#101d2e'}"/>
            <stop offset="55%" stop-color="${isPro ? '#d89b44' : '#4a8fe7'}"/>
            <stop offset="100%" stop-color="${isPro ? '#3b240b' : '#7353d6'}"/>
          </linearGradient>
        </defs>
        <ellipse cx="180" cy="196" rx="112" ry="10" fill="rgba(0,0,0,0.22)"/>
        <rect x="78" y="24" width="204" height="162" rx="13" fill="url(#ip-body-${uid})" stroke="${p.edge}" stroke-width="1.5"/>
        <rect x="84" y="30" width="192" height="150" rx="9" fill="#08080a"/>
        <rect x="90" y="36" width="180" height="138" rx="6" fill="url(#ip-scr-${uid})"/>
        <path d="M90 120 Q165 65 270 105 L270 174 L90 174 Z" fill="rgba(255,255,255,0.16)"/>
        <circle cx="180" cy="33" r="1.6" fill="#2c2c32"/>
      </svg>
    `;
  }

  if (type === "airpods-pro") {
    return `
      <svg class="hardware-svg" viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ap-case-${uid}" x1="120" y1="45" x2="240" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="65%" stop-color="#eceef2"/>
            <stop offset="100%" stop-color="#c9cdd6"/>
          </linearGradient>
        </defs>
        <ellipse cx="180" cy="186" rx="66" ry="10" fill="rgba(0,0,0,0.2)"/>
        <rect x="115" y="46" width="130" height="126" rx="34" fill="url(#ap-case-${uid})" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="115" y1="88" x2="245" y2="88" stroke="rgba(0,0,0,0.12)" stroke-width="1.5"/>
        <rect x="158" y="84" width="44" height="7" rx="3.5" fill="#d3d7df"/>
        <circle cx="180" cy="116" r="3" fill="#4cd964"/>
        <!-- Subtle Earbud silhouettes -->
        <circle cx="152" cy="70" r="12" fill="rgba(0,0,0,0.04)"/>
        <circle cx="208" cy="70" r="12" fill="rgba(0,0,0,0.04)"/>
      </svg>
    `;
  }

  if (type === "airpods-max") {
    return `
      <svg class="hardware-svg" viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="apm-cup-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${p.body1}"/>
            <stop offset="100%" stop-color="${p.body2}"/>
          </linearGradient>
        </defs>
        <ellipse cx="180" cy="192" rx="82" ry="10" fill="rgba(0,0,0,0.2)"/>
        <!-- Headband -->
        <path d="M112 118 C112 42, 248 42, 248 118" stroke="${p.body2}" stroke-width="14" stroke-linecap="round"/>
        <path d="M112 118 C112 42, 248 42, 248 118" stroke="${p.edge}" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
        <!-- Left & Right Cups -->
        <rect x="94" y="108" width="38" height="66" rx="18" fill="url(#apm-cup-${uid})" stroke="${p.edge}" stroke-width="1.2"/>
        <rect x="128" y="114" width="12" height="54" rx="6" fill="${p.deck}"/>
        <rect x="228" y="108" width="38" height="66" rx="18" fill="url(#apm-cup-${uid})" stroke="${p.edge}" stroke-width="1.2"/>
        <rect x="220" y="114" width="12" height="54" rx="6" fill="${p.deck}"/>
      </svg>
    `;
  }

  /* Studio Display */
  return `
    <svg class="hardware-svg" viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="sd-scr-${uid}" x1="58" y1="24" x2="302" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#171e2c"/>
          <stop offset="50%" stop-color="#e39f42"/>
          <stop offset="100%" stop-color="#2c1d11"/>
        </linearGradient>
        <linearGradient id="sd-stand-${uid}" x1="150" y1="154" x2="210" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#b9bcc4"/>
          <stop offset="100%" stop-color="#eef0f3"/>
        </linearGradient>
      </defs>
      <ellipse cx="180" cy="194" rx="90" ry="9" fill="rgba(0,0,0,0.22)"/>
      <path d="M164 152 L196 152 L202 186 L158 186 Z" fill="url(#sd-stand-${uid})"/>
      <rect x="138" y="184" width="84" height="6" rx="3" fill="#d5d7dd"/>
      <rect x="52" y="18" width="256" height="138" rx="6" fill="#09090b" stroke="#c8cbd2" stroke-width="2"/>
      <rect x="60" y="26" width="240" height="122" rx="2" fill="url(#sd-scr-${uid})"/>
      <path d="M60 112 C130 68, 210 135, 300 58 L300 148 L60 148 Z" fill="rgba(255,255,255,0.14)"/>
    </svg>
  `;
};
