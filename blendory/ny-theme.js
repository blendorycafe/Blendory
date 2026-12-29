// ny-theme.js — Auto-expires after Jan 5, 2027 (IST)
(function applyBlendoryNewYearTheme() {
  const expiresAt = new Date("2027-01-05T23:59:59+05:30").getTime();
  if (Date.now() > expiresAt) return;

  document.body.classList.add("ny-theme");

  function decorateLogo() {
    const logoBtn =
      document.getElementById("menu-drawer-btn") ||
      document.querySelector(".logo-btn") ||
      document.querySelector(".checkout-back-btn")?.parentElement?.querySelector("img")?.parentElement;

    if (!logoBtn || logoBtn.querySelector(".ny-cap")) return;

    const cap = document.createElement("span");
    cap.className = "ny-cap";
    cap.setAttribute("aria-hidden", "true");
    cap.innerHTML = `
      <svg viewBox="0 0 64 64" width="34" height="34" fill="none">
        <defs>
          <linearGradient id="nyCapGreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2a5a3a"/>
            <stop offset="100%" stop-color="#142b1c"/>
          </linearGradient>
          <linearGradient id="nyGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fff3b8"/>
            <stop offset="45%" stop-color="#d4a63a"/>
            <stop offset="100%" stop-color="#9e7118"/>
          </linearGradient>
        </defs>
        <polygon points="32,10 10,50 54,50" fill="url(#nyCapGreen)" stroke="url(#nyGold)" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M22,30 L42,30 M16,40 L48,40" stroke="url(#nyGold)" stroke-width="3" stroke-linecap="round"/>
        <circle cx="32" cy="8" r="6" fill="url(#nyGold)"/>
        <ellipse cx="32" cy="50" rx="22" ry="5" fill="url(#nyGold)"/>
      </svg>
    `;

    const bow = document.createElement("span");
    bow.className = "ny-bow";
    bow.setAttribute("aria-hidden", "true");
    bow.innerHTML = `
      <svg viewBox="0 0 80 44" width="40" height="22" fill="none">
        <defs>
          <linearGradient id="nyBowGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fff4bf"/>
            <stop offset="40%" stop-color="#e2b74a"/>
            <stop offset="75%" stop-color="#b98620"/>
            <stop offset="100%" stop-color="#f3d478"/>
          </linearGradient>
        </defs>
        <path d="M36,22 C24,4 4,8 8,22 C12,36 28,32 36,22 Z" fill="url(#nyBowGold)" stroke="#9e7118" stroke-width="1.5"/>
        <path d="M44,22 C56,4 76,8 72,22 C68,36 52,32 44,22 Z" fill="url(#nyBowGold)" stroke="#9e7118" stroke-width="1.5"/>
        <path d="M34,26 L24,42 L34,37 L40,42 L40,26 Z" fill="url(#nyBowGold)" stroke="#9e7118" stroke-width="1.2"/>
        <path d="M46,26 L56,42 L46,37 L40,42 L40,26 Z" fill="url(#nyBowGold)" stroke="#9e7118" stroke-width="1.2"/>
        <rect x="33" y="14" width="14" height="14" rx="5" fill="url(#nyBowGold)" stroke="#9e7118" stroke-width="1.5"/>
      </svg>
    `;

    logoBtn.appendChild(cap);
    logoBtn.appendChild(bow);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", decorateLogo);
  } else {
    decorateLogo();
  }
})();
