---
name: deploy-statetty
description: Prepara y verifica la entrega del módulo Codex-Hackathon en nodeLab de Statetty. Úsala cuando se trabaje en su despliegue o falle la conexión de la bitácora.
---

# Entrega del módulo de Statetty

1. Consulta las instrucciones vigentes del repositorio de Statetty antes de modificarlo. El módulo local está en `servicios/codex-hackathon` dentro de nodeLab.
2. Comprueba la sintaxis y las pruebas aisladas en el entorno de pruebas de Statetty. Mantén los datos de prueba fuera de producción.
3. Revisa el diff y guarda solo los archivos propios. Sube el commit autorizado por terminal cuando corresponda.
4. El despliegue de nodeLab en la VPS sigue el procedimiento del dueño de Statetty. Confirma quién lo ejecuta y verifica después la respuesta pública de la bitácora. Un commit en GitHub no confirma que la VPS esté actualizada.
5. Si la API no responde, conserva la portada estática y registra el estado real. Evita cambios improvisados en la base de datos o en otros servicios.

## Mejoras del proceso

Registra cada fallo en `Vault/Dificultades.md` y actualiza esta habilidad con la corrección comprobada. Si el despliegue sigue pendiente, deja constancia del siguiente paso.
