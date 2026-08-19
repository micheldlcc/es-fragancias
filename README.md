# E.S. Fragancias — Catálogo de perfumes

Sitio estático (HTML + CSS + JS puro, sin frameworks ni build) para el
catálogo interactivo de E.S. Fragancias. Pensado para editarse en Visual
Studio Code y publicarse gratis en Netlify (subdominio `.netlify.app`).

## Estructura del proyecto

```
es-fragancias/
├── index.html          → estructura de la página (una sola página)
├── css/
│   └── styles.css      → todos los estilos (paleta, tipografía, layout)
├── js/
│   ├── config.js       → datos del negocio: WhatsApp, redes, marca
│   ├── data.js         → EL CATÁLOGO: aquí van todos los perfumes
│   ├── icons.js         → íconos SVG de las notas olfativas
│   ├── bottle.js        → dibuja el frasco de cada perfume (placeholder)
│   └── app.js           → lógica: filtros, buscador, paginación, modal
├── assets/
│   └── favicon.svg      → ícono de pestaña del navegador
└── netlify.toml         → configuración para publicar en Netlify
```

No hay proceso de build: se edita y se recarga, así de simple.

## Cómo probarlo en tu computadora (VS Code)

1. Abre la carpeta `es-fragancias` en Visual Studio Code.
2. Instala la extensión **Live Server** (de Ritwick Dey) si no la tienes.
3. Click derecho sobre `index.html` → **"Open with Live Server"**.
4. Se abrirá el navegador en algo como `http://127.0.0.1:5500` y se
   recargará solo cada vez que guardes un archivo.

También puedes usar cualquier otro servidor local (por ejemplo
`npx serve .` o `python -m http.server`), el sitio no depende de Live
Server en particular.

## Cómo agregar o editar perfumes

Todo el catálogo vive en **`js/data.js`**, dentro del arreglo `PERFUMES`.
Para agregar uno nuevo, copia un bloque existente y cambia los datos:

```js
{
  id: "nombre-unico-sin-espacios",
  nombre: "Nombre del perfume",
  marca: "Marca",
  categoria: "arabe",       // "arabe" | "disenador" | "nicho"
  genero: "hombre",         // "hombre" | "mujer" | "unisex"
  precio: "$950",           // deja "" si aún no se define
  colores: ["#8a6d3b", "#0c0c0c"],  // degradado del frasco (placeholder)
  descripcion: "Texto largo para la ficha ampliada...",
  idealPara: ["Clima frío", "Noche"],
  familias: [
    { nombre: "Amaderado", intensidad: 80 } // intensidad de 0 a 100
  ],
  notas: [
    { nombre: "Vainilla", icono: "vainilla" } // ver claves en icons.js
  ],
  destacado: true,
}
```

El sitio se actualiza solo: no hace falta tocar HTML ni CSS para agregar
perfumes nuevos.

### Cuando llegue el catálogo real con fotos

Ahora mismo cada perfume se muestra con un frasco dibujado en SVG
(usando el campo `colores`), porque todavía no hay fotos. En cuanto las
tengas:

1. Guarda las fotos en una carpeta, por ejemplo `assets/fotos/`.
2. Agrega el campo `imagen` a ese perfume en `data.js`:
   `imagen: "assets/fotos/khamrah.jpg"`
3. (Este campo aún no está conectado en `bottle.js` — es el siguiente
   paso natural cuando lleguen las fotos: hay que cambiar `bottleSVG`
   para que, si existe `perfume.imagen`, devuelva un `<img>` en vez del
   SVG. Lo dejo listo como comentario en `bottle.js` para no adelantar
   diseño sin ver las fotos reales primero.)

### Agregar más colecciones (categorías)

En `js/data.js`, en el arreglo `CATEGORIAS`, agrega un objeto nuevo:

```js
{ id: "vintage", nombre: "Vintage / Descontinuados" }
```

Y en `js/app.js`, en `CATEGORY_COPY`, agrega el texto de presentación de
esa colección (el encabezado que aparece arriba de la cuadrícula al
filtrar). Después, en cualquier perfume de `data.js`, usa
`categoria: "vintage"`.

## Cómo actualizar los datos del negocio

Todo en **`js/config.js`**:

- `whatsappNumber`: número de WhatsApp de ventas, formato
  `52` + `10 dígitos` (sin +, sin espacios, sin guiones).
- `whatsappMessageTemplate`: mensaje que se autocompleta al presionar
  "Cómpralo ya". `{perfume}` se reemplaza por el nombre del perfume.
- `social`: enlaces a Instagram / Facebook / TikTok.
- `itemsPerPage`: cuántas tarjetas se ven por página antes de paginar.

## Publicarlo en Netlify (gratis, sin dominio propio)

**Opción A — arrastrar y soltar (la más rápida):**

1. Entra a [app.netlify.com](https://app.netlify.com) y crea una cuenta
   gratuita.
2. En el panel principal, arrastra la carpeta `es-fragancias` completa
   al área que dice "Deploy manually" / "Drag and drop".
3. Netlify sube el sitio y te da una URL tipo
   `https://nombre-aleatorio.netlify.app`.
4. Puedes cambiar ese nombre en **Site settings → Change site name**
   por algo como `es-fragancias.netlify.app` (si está disponible).

**Opción B — conectado a GitHub (recomendada a futuro):**

1. Sube esta carpeta a un repositorio en GitHub.
2. En Netlify: **Add new site → Import an existing project → GitHub**.
3. Selecciona el repositorio. Como es HTML/CSS/JS puro, deja el
   comando de build vacío y el "Publish directory" como `.` (raíz).
4. Cada vez que hagas `git push`, Netlify vuelve a publicar el sitio
   solo.

## Estado actual del catálogo

El catálogo tiene **166 perfumes reales** cargados en `js/data.js`,
clasificados en Árabes / Diseñador / Nicho, cada uno con foto local
en `assets/fotos/` (ver `GUIA_CAMBIAR_IMAGENES.md`). Datos a tener
en cuenta:

- **No se muestran precios** (a pedido del cliente) — el campo
  `precio` existe en cada perfume por si en el futuro se quiere
  activar, pero la interfaz no lo usa actualmente.
- **Notas, familias olfativas y descripciones** se armaron con
  conocimiento de perfumería, verificando en Fragrantica los
  perfumes de nicho. Para las líneas árabes con muchas variantes de
  color/nombre (Hawas, Odyssey, Rome, etc.) las notas están
  estimadas según el perfil típico de la línea.
- **Fotos pendientes de mejorar:** ver `PENDIENTE_FOTOS.md` — lista
  de trabajo con los IDs de Fragrantica ya identificados para varios
  perfumes de la lista que dio el cliente, lista para que se
  terminen de descargar y colocar en `assets/fotos/`.

## Decants (agregado 2026-08-15)

Cada perfume ahora tiene, además del botón "Ficha", un botón
**"Decants"** que abre la ficha completa y salta directo a una
sección nueva: **"Decants disponibles"**, con un carrusel horizontal
de las 4 presentaciones (3ml / 5ml / 10ml / 30ml). Cada tarjeta de
decant muestra:

- El frasco atomizador propio de E.S. Fragancias para cada presentación,
  recortado de la referencia proporcionada por el cliente y guardado en
  `assets/decant-3ml.png`, `decant-5ml.png`, `decant-10ml.png` y
  `decant-30ml.png`.
- El nombre del perfume.
- Aplicaciones aproximadas (calculadas a ~20 por ml — editable).
- Un botón de WhatsApp propio que arma un mensaje mencionando el
  tamaño exacto pedido.

**Para ajustar tamaños, aplicaciones o el mensaje de WhatsApp de
decants:** todo vive en `js/config.js`, en `decantSizes` y
`whatsappDecantMessageTemplate`. No hace falta tocar `app.js` ni el
HTML — agregar o quitar un tamaño en ese arreglo actualiza el
carrusel solo.

## Qué falta por definir con el cliente

- Terminar de reemplazar las fotos de baja calidad de la lista que
  dio el cliente (ver `PENDIENTE_FOTOS.md`).
- Si en algún momento sí quiere mostrar precios (incluyendo precios
  de los decants, que ahora mismo no se muestran).
- Confirmar si el logo generado (los tres anillos entrelazados) se
  queda como identidad final o si el cliente quiere ajustes.

Datos de contacto ya cargados: WhatsApp **+52 33 1575 4496** e
Instagram **@e.s.fragancias** (`js/config.js`).


## Actualización 2026-08-11
- Se reemplazaron y recompusieron las imágenes señaladas por el cliente, usando recorte de transparencia para aprovechar mejor los píxeles reales; varias se sustituyeron por fuentes de producto de mayor resolución.
- Menú flotante de colecciones al hacer scroll: Árabes, Diseñador y Nicho.
- Botón discreto para volver a toda la colección.
- Fichas corregidas en las fragancias verificadas, ampliando las notas donde la ficha original estaba incompleta o tenía notas incorrectas.

## Fotos del catálogo
Las imágenes se cargan únicamente desde `assets/fotos/`. Puedes sustituir cualquier archivo por una foto propia manteniendo exactamente el mismo nombre. Consulta `GUIA_CAMBIAR_IMAGENES.md`.
