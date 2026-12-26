# Codex Hackathon

Landing pública y bitácora del evento. Sitio estático en español, preparado para GitHub Pages.

## Vista local

Desde esta carpeta, ejecuta `python -m http.server 8080` y abre http://localhost:8080.
También está disponible la ruta http://localhost:8080/es/.

## Publicación

En la configuración de GitHub Pages, selecciona la rama principal y la carpeta raíz. El sitio no requiere compilación.

## Editar la bitácora

En `assets/content.js`, añade una entrada al principio de `logEntries`. Usa un identificador único, una fecha y los textos en `translations.es`. Los datos se publican junto con el sitio.

## Idiomas

Los textos de interfaz están en `siteContent.es`. Para incorporar otro idioma, añade su objeto de textos y las traducciones de las entradas en el mismo archivo. El selector se genera a partir de los idiomas disponibles. Actualmente solo se publica español.

## Servicio editorial opcional

`assets/site-config.js` permite indicar una URL pública para la bitácora. Sin una URL configurada, la portada usa las entradas locales.
