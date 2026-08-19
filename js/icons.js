/**
 * ICONOGRAFÍA DE NOTAS OLFATIVAS
 * ---------------------------------------------------------
 * Íconos de línea, dibujados a mano en SVG (nada de emojis ni
 * librerías externas). Cada clave se usa en js/data.js dentro
 * del campo "icono" de cada nota.
 *
 * Si el catálogo real trae notas que no están aquí, agrega una
 * nueva clave siguiendo el mismo patrón: un <svg> con viewBox
 * "0 0 48 48" y trazos con stroke="currentColor".
 * ---------------------------------------------------------
 */

const ICONS = {
  flor: `<svg viewBox="0 0 48 48" fill="none"><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M24 24c0-5 3.5-9 8-9s6 4 6 7-3 6-6 6"/><path d="M24 24c0-5-3.5-9-8-9s-6 4-6 7 3 6 6 6"/><path d="M24 24c-5 0-9 3.5-9 8s4 6 7 6 6-3 6-6"/><path d="M24 24c5 0 9 3.5 9 8s-4 6-7 6-6-3-6-6"/><circle cx="24" cy="24" r="3.2"/><path d="M24 30v9"/></g></svg>`,

  citrico: `<svg viewBox="0 0 48 48" fill="none"><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="26" r="12"/><path d="M24 14c1.5-3 4-5 7-5.5"/><path d="M24 26l8-8M24 26l-8-8M24 26l0-10.5M24 26l8 4M24 26l-8 4"/></g></svg>`,

  madera: `<svg viewBox="0 0 48 48" fill="none"><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 30c4-10 12-18 22-20"/><path d="M13 30c4-9 11-16 20-18.5"/><path d="M8 30h9M13 30h9"/><ellipse cx="34" cy="8.5" rx="4.5" ry="3" transform="rotate(30 34 8.5)"/></g></svg>`,

  ambar: `<svg viewBox="0 0 48 48" fill="none"><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M24 6c6 8 11 15.5 11 22a11 11 0 1 1-22 0c0-6.5 5-14 11-22Z"/></g></svg>`,

  vainilla: `<svg viewBox="0 0 48 48" fill="none"><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 33c8-14 20-20 30-21"/><ellipse cx="14.5" cy="30" rx="3.2" ry="2" transform="rotate(-35 14.5 30)"/><ellipse cx="21" cy="24.5" rx="3.2" ry="2" transform="rotate(-35 21 24.5)"/><ellipse cx="27.5" cy="19.5" rx="3.2" ry="2" transform="rotate(-35 27.5 19.5)"/><circle cx="37" cy="11" r="3.3"/></g></svg>`,

  especia: `<svg viewBox="0 0 48 48" fill="none"><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M24 6v6M14 12l4 5M34 12l-4 5M9 26h6M33 26h6M24 6c-9 6-9 26 0 36 9-10 9-30 0-36Z"/></g></svg>`,

  pachuli: `<svg viewBox="0 0 48 48" fill="none"><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M24 40V16"/><path d="M24 16c-6 0-10-4-10-10 6 0 10 4 10 10Z"/><path d="M24 22c6 0 10-4 10-10-6 0-10 4-10 10Z"/><path d="M24 40c-5 0-8-3-8-7 5 0 8 3 8 7Z"/><path d="M24 34c5 0 8-3 8-7-5 0-8 3-8 7Z"/></g></svg>`,

  almizcle: `<svg viewBox="0 0 48 48" fill="none"><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 24c3-6 7-9 10-9s4 3 4 6-2 6-4 6 3 3 3 6-2 6-5 6-6-3-6-9"/><path d="M41 24c-3-6-7-9-10-9"/></g></svg>`,

  cuero: `<svg viewBox="0 0 48 48" fill="none"><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="14" width="28" height="20" rx="2"/><path d="M10 20h28M18 14v20M30 14v20"/></g></svg>`,

  oud: `<svg viewBox="0 0 48 48" fill="none"><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 40c-4-10 2-16 2-24 0-5-2-7-2-7"/><path d="M24 40c-4-11 3-17 2-26-.5-4.5-3-6-3-6"/><path d="M33 40c-4-10 2-16 2-24 0-5-2-7-2-7"/></g></svg>`,
};

function getIconSVG(key) {
  return ICONS[key] || ICONS.flor;
}
