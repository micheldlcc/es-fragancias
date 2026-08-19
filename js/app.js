/**
 * APP.JS — arma toda la página a partir de CONFIG (config.js)
 * y PERFUMES / CATEGORIAS (data.js). No necesitas tocar este
 * archivo para actualizar contenido: edita config.js y data.js.
 */

const state = {
  categoria: null,
  genero: "todos",
  busqueda: "",
  orden: "destacado",
  pagina: 1,
};

const GENEROS = [
  { id: "todos", nombre: "Todos" },
  { id: "hombre", nombre: "Hombre" },
  { id: "mujer", nombre: "Mujer" },
  { id: "unisex", nombre: "Unisex" },
];

const CATEGORY_COPY = {
  todos: {
    eyebrow: "Catálogo completo",
    title: "Toda la colección",
    text: "Todas nuestras fragancias en un solo lugar. Usa los filtros para encontrar justo lo que buscas.",
  },
  arabe: {
    eyebrow: "Colección",
    title: "Perfumes árabes",
    text: "Composiciones densas y envolventes: oud, ámbar, especias y resinas con una proyección que dura todo el día.",
  },
  disenador: {
    eyebrow: "Colección",
    title: "Perfumes de diseñador",
    text: "Las casas de moda más reconocidas del mundo, con fragancias versátiles pensadas para el día a día y ocasiones especiales.",
  },
  nicho: {
    eyebrow: "Colección",
    title: "Perfumería de nicho",
    text: "Composiciones exclusivas de casas independientes, para quienes buscan algo distinto a lo convencional.",
  },
};

let uidCounter = 0;

/* ---------------------- helpers ---------------------- */

function whatsappLink(perfumeName) {
  const msg = CONFIG.whatsappMessageTemplate.replace(
    "{perfume}",
    perfumeName || ""
  );
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

function whatsappDecantLink(perfumeName, ml) {
  const msg = CONFIG.whatsappDecantMessageTemplate
    .replace("{perfume}", perfumeName || "")
    .replace("{ml}", ml);
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

function normalize(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function categoriaLabel(id) {
  const c = CATEGORIAS.find((c) => c.id === id);
  return c ? c.nombre : id;
}

/* ---------------------- filtrado ---------------------- */

function getFilteredPerfumes() {
  let list = PERFUMES.slice();

  // El buscador es global: puede encontrar perfumes incluso antes de elegir una colección.
  // Sin colección y sin búsqueda, mantenemos oculto el catálogo hasta que el usuario elija una.
  if (!state.categoria && !state.busqueda.trim()) return [];

  if (state.categoria && state.categoria !== "todos") {
    list = list.filter((p) => p.categoria === state.categoria);
  }
  if (state.genero !== "todos") {
    // los perfumes unisex aplican tanto para "hombre" como para "mujer"
    list = list.filter((p) => p.genero === state.genero || p.genero === "unisex");
  }
  if (state.busqueda.trim()) {
    const q = normalize(state.busqueda);
    list = list.filter((p) => {
      const haystack = normalize(
        [p.nombre, p.marca, ...(p.notas || []).map((n) => n.nombre), ...(p.idealPara || [])].join(" ")
      );
      return haystack.includes(q);
    });
  }

  switch (state.orden) {
    case "az":
      list.sort((a, b) => a.nombre.localeCompare(b.nombre));
      break;
    case "za":
      list.sort((a, b) => b.nombre.localeCompare(a.nombre));
      break;
    case "marca":
      list.sort((a, b) => a.marca.localeCompare(b.marca));
      break;
    default:
      list.sort((a, b) => (b.destacado === true) - (a.destacado === true));
  }

  return list;
}

/* ---------------------- render: filtros ---------------------- */

function collectionCounts() {
  return CATEGORIAS.reduce((acc, c) => {
    if (c.id !== "todos") acc[c.id] = PERFUMES.filter((p) => p.categoria === c.id).length;
    return acc;
  }, {});
}

function renderCollectionGate() {
  const gate = document.getElementById("collectionGate");
  const grid = document.getElementById("collectionGateGrid");
  if (!gate || !grid) return;
  const counts = collectionCounts();
  const allowed = CATEGORIAS.filter((c) => c.id !== "todos");
  const descriptions = {
    arabe: "Árabes, intensos y envolventes.",
    disenador: "Casas reconocidas y clásicos modernos.",
    nicho: "Composiciones exclusivas y diferentes.",
  };
  grid.innerHTML = allowed.map((c) => `
    <button class="collection-choice ${c.id === state.categoria ? "active" : ""}" type="button" data-collection-cat="${c.id}">
      <span class="collection-choice-index">${String(allowed.indexOf(c) + 1).padStart(2, "0")}</span>
      <span class="collection-choice-copy">
        <span class="collection-choice-title">${c.nombre}</span>
        <span class="collection-choice-desc">${descriptions[c.id] || ""}</span>
      </span>
      <span class="collection-choice-count">${counts[c.id] || 0} fragancias <span aria-hidden="true">→</span></span>
    </button>`).join("");

  // Si el usuario está buscando, ocultamos el selector para mostrar inmediatamente los resultados.
  gate.hidden = !!state.categoria || !!state.busqueda.trim();
  grid.querySelectorAll("[data-collection-cat]").forEach((btn) => {
    btn.addEventListener("click", () => setCategory(btn.dataset.collectionCat));
  });
}

function setCategory(id, smooth = true) {
  state.categoria = id;
  state.pagina = 1;
  document.getElementById("catalogControls").hidden = false;
  document.getElementById("categoryIntro").hidden = false;
  document.getElementById("collectionGate").hidden = true;
  renderAll();
  if (smooth) document.getElementById("catalogControls").scrollIntoView({ behavior: "smooth", block: "start" });
}

function clearCategory() {
  state.categoria = null;
  state.genero = "todos";
  state.busqueda = "";
  state.pagina = 1;
  const search = document.getElementById("searchInput");
  if (search) search.value = "";
  const controls = document.getElementById("catalogControls");
  if (controls) controls.hidden = true;
  renderAll();
  document.getElementById("collectionGate").hidden = false;
  document.getElementById("collectionGate").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderGenderPills() {
  const el = document.getElementById("genderPills");
  el.innerHTML = GENEROS.map(
    (g) =>
      `<button class="pill ${g.id === state.genero ? "active" : ""}" data-gen="${g.id}">${g.nombre}</button>`
  ).join("");
  el.querySelectorAll(".pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.genero = btn.dataset.gen;
      state.pagina = 1;
      renderAll();
    });
  });
}

function renderCollectionState() {
  const controls = document.getElementById("catalogControls");
  const activeLabel = document.getElementById("activeCategoryLabel");
  const gate = document.getElementById("collectionGate");
  const searching = !!state.busqueda.trim();
  if (controls) controls.hidden = !state.categoria && !searching;
  if (gate) gate.hidden = !!state.categoria || searching;
  if (activeLabel) {
    activeLabel.textContent = state.categoria
      ? categoriaLabel(state.categoria)
      : searching
        ? "Resultados de búsqueda"
        : "—";
  }
}

/* ---------------------- render: intro de categoría ---------------------- */

function renderCategoryIntro() {
  const wrap = document.getElementById("categoryIntro");
  const copy = CATEGORY_COPY[state.categoria];
  if (!copy || !state.categoria || state.categoria === "todos") {
    wrap.hidden = true;
    return;
  }
  wrap.hidden = false;
  document.getElementById("categoryIntroEyebrow").textContent = copy.eyebrow;
  document.getElementById("categoryIntroTitle").textContent = copy.title;
  document.getElementById("categoryIntroText").textContent = copy.text;
}

/* ---------------------- render: grid + paginación ---------------------- */

function perfumeCardHTML(p) {
  uidCounter++;
  const notas = (p.notas || []).slice(0, 3).map((n) => n.nombre).join(" · ");
  return `
    <article class="perfume-card" data-id="${p.id}" tabindex="0">
      <span class="card-badge">${categoriaLabel(p.categoria)}</span>
      <div class="card-bottle">${bottleSVG(p, uidCounter)}</div>
      <div class="card-brand">${p.marca}</div>
      <h3 class="card-name">${p.nombre}</h3>
      <div class="card-notes">${(p.notas || []).slice(0, 3).map((n) => `<span class="note-chip">${n.nombre}</span>`).join("")}</div>
      <div class="card-actions">
        <button class="card-cta" data-id="${p.id}" data-action="ficha">Ficha</button>
        <button class="card-cta card-cta-decants" data-id="${p.id}" data-action="decants">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 3h6M10 3v4.2c0 .4-.15.78-.42 1.06L6.8 11.1A2 2 0 0 0 6 12.6V19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-6.4a2 2 0 0 0-.8-1.5l-2.78-2.84A1.5 1.5 0 0 1 14 7.2V3"/></svg>
          Decants
        </button>
      </div>
    </article>
  `;
}

function renderGrid() {
  const grid = document.getElementById("perfumeGrid");
  const filtered = getFilteredPerfumes();
  const perPage = CONFIG.itemsPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  if (state.pagina > totalPages) state.pagina = totalPages;

  document.getElementById("resultsCount").innerHTML = filtered.length
    ? `<strong>${filtered.length}</strong> fragancia${filtered.length === 1 ? "" : "s"} encontrada${filtered.length === 1 ? "" : "s"}`
    : "";

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <span class="eyebrow">Sin resultados</span>
        <h3>No encontramos ese aroma</h3>
        <p>Prueba con otra palabra, marca o quita algún filtro.</p>
      </div>`;
    document.getElementById("pagination").innerHTML = "";
    return;
  }

  const start = (state.pagina - 1) * perPage;
  const pageItems = filtered.slice(start, start + perPage);

  grid.innerHTML = pageItems.map(perfumeCardHTML).join("");

  grid.querySelectorAll(".perfume-card").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.id));
    card.addEventListener("keypress", (e) => {
      if (e.key === "Enter") openModal(card.dataset.id);
    });
  });
  grid.querySelectorAll(".card-cta").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const toDecants = btn.dataset.action === "decants";
      openModal(btn.dataset.id, { scrollTo: toDecants ? "decants" : null });
    });
  });

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const el = document.getElementById("pagination");
  if (totalPages <= 1) {
    el.innerHTML = "";
    return;
  }

  const visible = new Set([1, totalPages, state.pagina - 1, state.pagina, state.pagina + 1]);
  const pages = [...visible].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);
  const items = [];
  for (let i = 0; i < pages.length; i++) {
    if (i > 0 && pages[i] - pages[i - 1] > 1) items.push('<span class="page-ellipsis" aria-hidden="true">…</span>');
    const n = pages[i];
    items.push(`<button class="page-btn ${n === state.pagina ? "active" : ""}" data-page="${n}" aria-label="Página ${n}" ${n === state.pagina ? 'aria-current="page"' : ""}>${n}</button>`);
  }

  el.innerHTML = `
    <button class="page-btn nav" id="prevPage" ${state.pagina === 1 ? "disabled" : ""}>Anterior</button>
    <div class="page-numbers">${items.join("")}</div>
    <button class="page-btn nav" id="nextPage" ${state.pagina === totalPages ? "disabled" : ""}>Siguiente</button>
  `;

  el.querySelectorAll(".page-btn[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.pagina = Number(btn.dataset.page);
      renderGrid();
      document.getElementById("perfumeGrid").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const go = (delta) => {
    const next = Math.min(totalPages, Math.max(1, state.pagina + delta));
    if (next === state.pagina) return;
    state.pagina = next;
    renderGrid();
    document.getElementById("perfumeGrid").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const prev = document.getElementById("prevPage");
  const next = document.getElementById("nextPage");
  if (prev) prev.addEventListener("click", () => go(-1));
  if (next) next.addEventListener("click", () => go(1));
}

/* ---------------------- modal ---------------------- */

function renderModalDecants(p) {
  const wrap = document.getElementById("modalDecants");
  wrap.innerHTML = CONFIG.decantSizes
    .map(
      (size) => `
      <div class="decant-card">
        <span class="decant-tag">Decant</span>
        <img class="decant-vial" src="assets/decant-${size.ml}ml.png" alt="Decant de ${size.ml}ml" loading="lazy">
        <div class="decant-size">${size.ml} <span>ML</span></div>
        <div class="decant-name">${p.nombre}</div>
        <div class="decant-sprays">~${size.aplicaciones} aplicaciones aprox.</div>
        <a
          class="decant-buy"
          href="${whatsappDecantLink(p.nombre, size.ml)}"
          target="_blank"
          rel="noopener"
        >
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.26 4.81L2 22l5.42-1.36a9.9 9.9 0 0 0 4.62 1.14h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.06c-1.5 0-2.93-.4-4.18-1.15l-.3-.18-3.19.8.85-3.1-.2-.32a8.05 8.05 0 0 1-1.23-4.2c0-4.46 3.63-8.09 8.1-8.09 4.46 0 8.08 3.63 8.08 8.09 0 4.46-3.62 8.15-8.13 8.15Z"/></svg>
          Pedir este decant
        </a>
      </div>`
    )
    .join("");
}

function openModal(id, options = {}) {
  const p = PERFUMES.find((p) => p.id === id);
  if (!p) return;

  document.getElementById("modalBadge").textContent = categoriaLabel(p.categoria);
  document.getElementById("modalBottle").innerHTML = bottleSVG(p, "modal");
  document.getElementById("modalBrand").textContent = p.marca;
  document.getElementById("modalName").textContent = p.nombre;
  document.getElementById("modalDesc").textContent = p.descripcion;

  document.getElementById("modalIdeal").innerHTML = (p.idealPara || [])
    .map((t) => `<span class="ideal-chip">${t}</span>`)
    .join("");

  document.getElementById("modalFamilies").innerHTML = (p.familias || [])
    .map(
      (f) => `
      <div class="family-row">
        <span class="family-label">${f.nombre}</span>
        <div class="family-track"><div class="family-fill" data-w="${f.intensidad}"></div></div>
      </div>`
    )
    .join("");

  document.getElementById("modalNotes").innerHTML = (p.notas || [])
    .map(
      (n) => `
      <div class="note-item">
        <span class="note-icon">${getIconSVG(n.icono)}</span>
        <span>${n.nombre}</span>
      </div>`
    )
    .join("");

  renderModalDecants(p);

  const priceEl = document.getElementById("modalPrice");
  priceEl.textContent = p.precio || "";
  priceEl.style.display = p.precio ? "block" : "none";

  document.getElementById("modalBuyBtn").href = whatsappLink(p.nombre);

  const overlay = document.getElementById("modalOverlay");
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";

  // animar barras después de mostrar el modal
  requestAnimationFrame(() => {
    setTimeout(() => {
      document.querySelectorAll(".family-fill").forEach((bar) => {
        bar.style.width = bar.dataset.w + "%";
      });
    }, 60);
  });

  const modalCard = document.getElementById("modalCard");
  if (options.scrollTo === "decants") {
    requestAnimationFrame(() => {
      const anchor = document.getElementById("decantSectionAnchor");
      if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  } else if (modalCard) {
    modalCard.scrollTop = 0;
  }
}

function closeModal() {
  const overlay = document.getElementById("modalOverlay");
  overlay.classList.remove("open");
  document.body.style.overflow = "";
  document.querySelectorAll(".family-fill").forEach((bar) => (bar.style.width = "0%"));
}

/* ---------------------- header / footer estáticos ---------------------- */

function socialIcon(key) {
  const icons = {
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 9h3V5h-3c-2.2 0-4 1.8-4 4v2H7v4h3v6h4v-6h3l1-4h-4V9c0-.6.4-1 1-1Z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M13 3v11.5a3.5 3.5 0 1 1-3-3.46"/><path d="M13 3c.5 2.7 2.3 4.5 5 5"/></svg>`,
  };
  return icons[key] || "";
}

function renderStaticChrome() {
  document.getElementById("brandNameHeader").textContent = CONFIG.brandName;
  document.getElementById("brandNameFooter").textContent = CONFIG.brandName;
  document.getElementById("brandNameYear").textContent = CONFIG.brandName;
  document.title = `${CONFIG.brandName} — Catálogo de perfumes`;
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("statTotal").textContent = PERFUMES.length;

  const waLink = whatsappLink("");
  document.getElementById("btnWhatsappHeader").href = waLink;
  document.getElementById("footerWhatsapp").href = waLink;
  const locEl = document.getElementById("footerLocation");
  if (CONFIG.location) {
    locEl.textContent = CONFIG.location;
  } else {
    locEl.hidden = true;
  }

  document.getElementById("footerCategories").innerHTML = CATEGORIAS.filter((c) => c.id !== "todos")
    .map((c) => `<a href="#" data-cat="${c.id}">${c.nombre}</a>`)
    .join("");
  document.querySelectorAll("#footerCategories a").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      setCategory(a.dataset.cat);
    });
  });

  const socialWrap = document.getElementById("socialRow");
  socialWrap.innerHTML = Object.entries(CONFIG.social || {})
    .map(([key, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${key}">${socialIcon(key)}</a>`)
    .join("");
}

/* ---------------------- eventos globales ---------------------- */

function bindGlobalEvents() {
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "modalOverlay") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  let searchTimer;
  document.getElementById("searchInput").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.busqueda = e.target.value;
      state.pagina = 1;
      renderGrid();
    }, 180);
  });

  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) sortSelect.addEventListener("change", (e) => { state.orden = e.target.value; renderGrid(); });
  const backBtn = document.getElementById("backToCollections");
  if (backBtn) backBtn.addEventListener("click", clearCategory);
}

/* ---------------------- init ---------------------- */

function renderAll() {
  renderCollectionState();
  renderCollectionGate();
  renderGenderPills();
  renderCategoryIntro();
  renderGrid();
}

document.addEventListener("DOMContentLoaded", () => {
  renderStaticChrome();
  bindGlobalEvents();
  renderAll();
});
