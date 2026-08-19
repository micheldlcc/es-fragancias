function bottleFallbackSVG(perfume, uid) {
  const [c1, c2] = (perfume && perfume.colores) || ["#8a6d3b", "#0c0c0c"];
  const gid = `grad-${(perfume && perfume.id) || "x"}-${uid}`;
  const initials = ((perfume && perfume.nombre) || "?")
    .split(" ")
    .filter((w) => w.length > 1)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return `
  <svg viewBox="0 0 220 320" class="bottle-svg" role="img" aria-label="${((perfume && perfume.nombre) || "").replace(/"/g, "&quot;")}">
    <defs>
      <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <ellipse cx="110" cy="300" rx="58" ry="10" fill="#000" opacity="0.35"/>
    <rect x="88" y="18" width="44" height="30" rx="4" fill="${c2}" stroke="#000" stroke-opacity="0.25"/>
    <rect x="95" y="6" width="30" height="16" rx="3" fill="#161616" stroke="#3a3a3a" stroke-width="1"/>
    <rect x="60" y="48" width="100" height="228" rx="10" fill="url(#${gid})"/>
    <rect x="60" y="48" width="100" height="228" rx="10" fill="none" stroke="#000" stroke-opacity="0.25"/>
    <text x="110" y="176" text-anchor="middle" fill="#f2ece1" font-family="'Cormorant Garamond', serif" font-size="20" letter-spacing="3">${initials}</text>
  </svg>`;
}

function bottleSVG(perfume, uid) {
  const localSrc = perfume.imagen || `assets/fotos/${perfume.id}.webp`;
  // Siempre usa la imagen local. Así puedes reemplazar manualmente
  // assets/fotos/<id>.webp sin que una URL externa la sobrescriba.
  const src = localSrc;
  const modal = uid === "modal";
  const safeId = String(perfume.id || "").replace(/[^a-zA-Z0-9_-]/g, "");
  return `
    <img
      src="${src}"
      data-local-src="${localSrc}"
      class="bottle-svg${modal ? " bottle-modal-img" : ""}"
      width="700"
      height="700"
      ${modal ? 'loading="eager"' : 'loading="lazy"'}
      decoding="async"
      fetchpriority="${modal ? "high" : "auto"}"
      alt="${String(perfume.nombre || "").replace(/"/g, '&quot;')}"
      onerror="this.onerror=null; if (this.dataset.localSrc && this.src !== this.dataset.localSrc) { this.src=this.dataset.localSrc; } else { this.outerHTML=bottleFallbackSVG(PERFUMES.find(p => p.id === '${safeId}') || {}, '${uid}') }"
    />
  `;
}
