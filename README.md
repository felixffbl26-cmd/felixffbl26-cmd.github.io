# Felix Fernando Bautista Layme | CV y portafolio

Página personal con mi CV y mis proyectos de software minero.

- Portafolio: https://felixffbl26-cmd.github.io
- CV imprimible: https://felixffbl26-cmd.github.io/cv.html

## Estructura

- `index.html`: portafolio (proyectos, experiencia, formación, liderazgo, habilidades, contacto).
- `cv.html`: CV en formato A4. Botón "Guardar como PDF" para descargarlo.
- `assets/css/style.css`: estilos.
- `assets/js/main.js`: modo claro/oscuro, menú activo, pestañas de X-BLAST, filtro de proyectos, visor de imágenes y animaciones.
- `assets/img/`: fotos, logos, capturas de X-BLAST (`xblast/`) y certificados (`certificados/`, cada uno con versión `-min` para la miniatura).
- `assets/docs/`: documentos descargables.

## Cómo actualizar

- Cambiar fotos: `assets/img/foto-campo.webp` (portada) y `assets/img/foto-cv.jpg` (CV), ambas verticales 4:5.
- Agregar un proyecto: copiar un bloque `<article class="mini">` en `index.html` y cambiar texto y enlaces.
  El atributo `data-cat` define en qué filtro aparece: `operaciones`, `ssoma`, `datos` o `web`.
- Ver en local: `python -m http.server 8765` y abrir http://localhost:8765
