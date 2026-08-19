/**
 * CONFIGURACIÓN DEL NEGOCIO
 * ---------------------------------------------------------
 * Edita este archivo en cuanto el cliente te pase sus datos
 * reales (WhatsApp, redes sociales, etc). No necesitas tocar
 * ningún otro archivo para actualizar esta información: se
 * usa en toda la página automáticamente.
 * ---------------------------------------------------------
 */

const CONFIG = {
  // Nombre de la marca (aparece en el header, footer y pestaña del navegador)
  brandName: "E.S. FRAGANCIAS",
  brandTagline: "Perfumería selecta",

  // Número de WhatsApp de ventas. Formato internacional SIN "+", SIN espacios,
  // SIN guiones.
  whatsappNumber: "523315754496",

  // Mensaje que se manda automáticamente al presionar "Cómpralo ya".
  // {perfume} se reemplaza por el nombre del perfume seleccionado.
  whatsappMessageTemplate:
    "Hola, me interesa el perfume {perfume}. ¿Me pueden dar más información?",

  // Mensaje para cuando piden un DECANT en tamaño específico.
  // {perfume} y {ml} se reemplazan automáticamente.
  whatsappDecantMessageTemplate:
    "Hola, quiero pedir un decant de {ml}ml de {perfume}.",

  // Tamaños de decant disponibles (en mililitros) y cuántas aplicaciones
  // (atomizaciones) trae aprox. cada uno. Editar aquí si el cliente
  // cambia los tamaños que ofrece o el criterio de aplicaciones por ml.
  decantSizes: [
    { ml: 3, aplicaciones: 60 },
    { ml: 5, aplicaciones: 100 },
    { ml: 10, aplicaciones: 200 },
    { ml: 30, aplicaciones: 600 },
  ],

  // Redes sociales (deja "#" si aún no se tiene el dato, el ícono no se rompe)
  social: {
    instagram: "https://www.instagram.com/e.s.fragancias",
  },

  // Cuántas tarjetas de perfume se muestran por página en el catálogo
  // (en móvil se ajusta solo por el diseño en columnas, este número
  // define cuántas hay antes de pasar a la siguiente página)
  itemsPerPage: 9,
};
