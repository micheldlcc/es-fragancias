# Cambiar las fotos manualmente

Las fotos del catálogo se cargan **solo desde `assets/fotos/`**. Ya no se usan URLs externas para sobrescribirlas.

## Cómo cambiar una foto

1. Busca el perfume en `js/data.js` y encuentra su `id`.
2. Entra a `assets/fotos/`.
3. Reemplaza el archivo que tenga ese mismo nombre, por ejemplo:

`assets/fotos/hawas-elixir.webp`

4. La nueva foto debe conservar el nombre exacto del archivo. Lo más sencillo es convertir tu foto a **WebP** y dejarla en ese formato.
5. No necesitas modificar `app.js`, `data.js` ni `index.html`.
6. Recarga el navegador con `Ctrl + F5` para evitar caché.

## Recomendación para que se vea bien

- Usa una foto de producto nítida, idealmente de **1000 px o más en su lado mayor**.
- Busca una foto donde la botella ocupe la mayor parte del encuadre.
- Lo ideal para este catálogo es **PNG/WebP con fondo transparente**.
- Evita capturas de pantalla, miniaturas o fotos con la botella muy lejos.
- No necesitas que la imagen sea 700x700 exactamente. El sitio se encarga de mostrarla con el mismo tamaño visual.

## Ejemplo

Para cambiar **Hawas Elixir**, reemplaza:

`assets/fotos/hawas-elixir.webp`

por tu nueva foto, manteniendo exactamente ese nombre.
