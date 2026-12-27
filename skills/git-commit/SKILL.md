---
name: git-commit
description: Gestiona commits y subidas de Codex-Hackathon por terminal. Úsala al preparar cambios para GitHub o resolver fallos de Git en este proyecto.
---

# Commits de Codex-Hackathon

1. Lee `git status --short --branch` y revisa los diffs. Separa los cambios propios de los ajenos.
2. Ejecuta las comprobaciones pertinentes al cambio. Revisa que no entren referencias locales, credenciales ni datos privados.
3. Prepara archivos concretos con `git add -- <archivos>`. Revisa `git diff --cached` antes del commit. Si hay cambios ajenos preparados, no los incluyas.
4. Crea un commit con un mensaje que describa el cambio. Sube la rama cuando el usuario haya autorizado la publicación y verifica el resultado.
5. Si Git no resuelve `github.com` en el entorno aislado, usa el acceso de red autorizado de la terminal cuando esté disponible. Comprueba el resultado antes de reintentar. GitHub Desktop queda como alternativa con aceptación del usuario.

## Mejoras del proceso

Ante cada fallo, registra el problema y su estado en `Vault/Dificultades.md`. Corrige esta habilidad con el diagnóstico o la solución comprobada. Si sigue abierto, documenta el próximo paso y evita presentar hipótesis como hechos.

Si la copia local del juego está atrasada y la descarga por Git queda esperando, consulta la versión remota antes de preparar una actualización. Conserva los cambios locales pendientes y actualiza la rama sin forzarla.
