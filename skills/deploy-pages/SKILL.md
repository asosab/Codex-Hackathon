---
name: deploy-pages
description: Publica y verifica la landing de Codex-Hackathon en GitHub Pages. Úsala para cambios del sitio y fallos de publicación de Pages.
---

# Publicación de la landing

1. Comprueba los cambios de HTML, CSS, JavaScript y las rutas relativas de la portada y `/es/`. Prueba el sitio localmente cuando el cambio afecte la interfaz.
2. Usa la habilidad `git-commit` para guardar y subir los cambios autorizados a `main`.
3. Pages se publica desde `main` y la raíz. Tras la subida, comprueba la ejecución de Pages y abre la URL pública cuando tengas acceso. Una subida correcta por sí sola no confirma el despliegue.
4. Si Pages aún está construyendo, consulta el estado antes de intervenir. Si falla, registra el resultado y revisa la causa antes de cambiar la configuración.

## Mejoras del proceso

Registra cada fallo en `Vault/Dificultades.md` y actualiza esta habilidad con el paso que evitó o resolvió el error. Conserva los pendientes cuando no puedas verificar la solución.

Para revisar una captura local con un script temporal, comprueba que la función de captura esté definida y verifica que se haya creado la imagen antes de revisarla.

Para probar la landing localmente con el servidor HTTP dentro del mismo proceso, ejecuta `python tests/landing_smoke.py --local`. Ejecuta también `tests/landing_smoke.py` contra la URL pública después de que Pages termine el despliegue.

Si GitHub Actions o el smoke público no resuelven los dominios desde el entorno aislado, repite la misma comprobación con el acceso de red autorizado. No cambies la configuración de Pages por un fallo local de DNS.

Los sitios externos protegidos por Cloudflare pueden devolver 403 a HEAD o a navegadores automatizados. Confirma el dominio oficial y el `href` publicado; no presentes ese 403 como un enlace roto ni intentes eludir el desafío.
