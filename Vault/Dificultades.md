# Dificultades

## 2026-12-26 · Git no resolvía github.com

**Problema**

La terminal aislada no pudo subir los commits a GitHub.

**Causa observada**

La conexión falló al resolver el dominio desde ese entorno.

**Solución**

Se repitió el `git push` con acceso de red autorizado. La subida terminó correctamente. GitHub Desktop queda como alternativa si la terminal sigue bloqueada.

La corrección quedó incorporada en `skills/git-commit/SKILL.md`.

## 2026-12-26 · GitHub Pages estaba deshabilitado

**Problema**

La URL pública devolvía 404.

**Causa comprobada**

El repositorio no tenía una fuente de publicación configurada.

**Solución**

Se habilitó Pages desde `main` y la raíz del repositorio. La ejecución terminó correctamente y la portada cargó.

La verificación de la publicación quedó en `skills/deploy-pages/SKILL.md`.

## 2026-12-26 · La portada parecía una misión espacial

**Problema**

La identidad visual se parecía demasiado a la referencia de NASA.

**Solución**

Se sustituyeron la ilustración orbital y la paleta oscura por una identidad de taller navideño. La portada ahora presenta el reto, las duplas y los datos del evento.

## Plantilla

### Fecha · Dificultad

- Problema
- Causa comprobada o hipótesis pendiente
- Solución aplicada o próximo paso
- Estado

[[Inicio]]

## 2026-12-26 · Vista previa de portada

La primera captura de prueba falló porque el script temporal no incluía la función de captura. Se sustituyó la llamada por la captura directa y se comprobó visualmente la portada.

## 2026-12-27 · Prueba local y hora de video

El comando de servidor temporal con Start-Process y Stop-Process fue rechazado por la política de ejecución. La prueba pasó usando un servidor HTTP en el mismo proceso de Python. La consulta de metadatos de un video de YouTube pidió iniciar sesión, por lo que su hora quedó sin registrar.

## 2026-12-27 · Actualización del repositorio del juego

La descarga por Git quedó esperando y se interrumpió. La consulta de GitHub confirmó que la copia local estaba atrasada. Se usó la versión remota como base para conservar los cambios pendientes de la copia local.

## 2026-12-29 · Servidor local aislado de Playwright

El smoke no pudo acceder al servidor HTTP iniciado en otra sesión de terminal y devolvió `ERR_CONNECTION_TIMED_OUT`. Se incorporó la opción `--local` a `tests/landing_smoke.py`; esta opción levanta el servidor dentro del mismo proceso de la prueba y lo cierra al terminar.

## 2026-12-29 · DNS bloqueado en las comprobaciones externas

La subida, la consulta de GitHub Actions y el primer smoke público no resolvieron los dominios externos desde el entorno aislado. Los mismos comandos se repitieron con el acceso de red autorizado: el push terminó, Pages completó el despliegue y el smoke público pasó.

## 2026-12-29 · Tripo AI bloquea comprobaciones automatizadas

El sitio oficial de Tripo AI respondió 403 a una solicitud HEAD y mostró un desafío de Cloudflare al abrirlo con Playwright. El dominio `tripo3d.ai` se confirmó como oficial, pero no se tomó el 403 automatizado como señal de que el enlace estuviera roto. La landing verifica la dirección exacta y no intenta eludir el desafío del sitio externo.
