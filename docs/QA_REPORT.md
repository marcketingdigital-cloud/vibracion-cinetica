# QA_REPORT · P01 V7.0-RC01

**102 comprobaciones ejecutadas: 102 PASÓ, 0 FALLÓ** en Chromium headless sobre HTML autónomo cargado en memoria (no servidor de producción). Cada comprobación es acotada; no representa 102 funcionalidades distintas.

## Resultados ejecutados

| Prueba | Estado |
|---|---|
| 1440px sin overflow | PASÓ |
| 1440px recursos de imagen | PASÓ |
| 1440px tres originales referenciados | PASÓ |
| 1440px siguiente | PASÓ |
| 1440px anterior | PASÓ |
| 1440px límite circular | PASÓ |
| 1440px indicador | PASÓ |
| 1440px teclado | PASÓ |
| 1440px aviso P02 real | PASÓ |
| 1440px modal cierra | PASÓ |
| 1440px historia abre | PASÓ |
| 1440px reduce motion | PASÓ |
| 1440px enlaces internos resuelven | PASÓ |
| 1440px sin errores JS ni fallos de recursos | PASÓ |
| 1024px sin overflow | PASÓ |
| 1024px recursos de imagen | PASÓ |
| 1024px tres originales referenciados | PASÓ |
| 1024px siguiente | PASÓ |
| 1024px anterior | PASÓ |
| 1024px límite circular | PASÓ |
| 1024px indicador | PASÓ |
| 1024px teclado | PASÓ |
| 1024px aviso P02 real | PASÓ |
| 1024px modal cierra | PASÓ |
| 1024px historia abre | PASÓ |
| 1024px reduce motion | PASÓ |
| 1024px enlaces internos resuelven | PASÓ |
| 1024px sin errores JS ni fallos de recursos | PASÓ |
| 800px sin overflow | PASÓ |
| 800px recursos de imagen | PASÓ |
| 800px tres originales referenciados | PASÓ |
| 800px siguiente | PASÓ |
| 800px anterior | PASÓ |
| 800px límite circular | PASÓ |
| 800px indicador | PASÓ |
| 800px teclado | PASÓ |
| 800px menú abre y seis destinos | PASÓ |
| 800px Escape y foco | PASÓ |
| 800px menú cierra al navegar | PASÓ |
| 800px gesto táctil simulado | PASÓ |
| 800px aviso P02 real | PASÓ |
| 800px modal cierra | PASÓ |
| 800px historia abre | PASÓ |
| 800px reduce motion | PASÓ |
| 800px enlaces internos resuelven | PASÓ |
| 800px sin errores JS ni fallos de recursos | PASÓ |
| 390px sin overflow | PASÓ |
| 390px recursos de imagen | PASÓ |
| 390px tres originales referenciados | PASÓ |
| 390px siguiente | PASÓ |
| 390px anterior | PASÓ |
| 390px límite circular | PASÓ |
| 390px indicador | PASÓ |
| 390px teclado | PASÓ |
| 390px menú abre y seis destinos | PASÓ |
| 390px Escape y foco | PASÓ |
| 390px menú cierra al navegar | PASÓ |
| 390px gesto táctil simulado | PASÓ |
| 390px aviso P02 real | PASÓ |
| 390px modal cierra | PASÓ |
| 390px historia abre | PASÓ |
| 390px reduce motion | PASÓ |
| 390px enlaces internos resuelven | PASÓ |
| 390px sin errores JS ni fallos de recursos | PASÓ |
| 360px sin overflow | PASÓ |
| 360px recursos de imagen | PASÓ |
| 360px tres originales referenciados | PASÓ |
| 360px siguiente | PASÓ |
| 360px anterior | PASÓ |
| 360px límite circular | PASÓ |
| 360px indicador | PASÓ |
| 360px teclado | PASÓ |
| 360px menú abre y seis destinos | PASÓ |
| 360px Escape y foco | PASÓ |
| 360px menú cierra al navegar | PASÓ |
| 360px gesto táctil simulado | PASÓ |
| 360px aviso P02 real | PASÓ |
| 360px modal cierra | PASÓ |
| 360px historia abre | PASÓ |
| 360px reduce motion | PASÓ |
| 360px enlaces internos resuelven | PASÓ |
| 360px sin errores JS ni fallos de recursos | PASÓ |
| 768px sin overflow | PASÓ |
| 768px recursos de imagen | PASÓ |
| 768px tres originales referenciados | PASÓ |
| 768px siguiente | PASÓ |
| 768px anterior | PASÓ |
| 768px límite circular | PASÓ |
| 768px indicador | PASÓ |
| 768px teclado | PASÓ |
| 768px menú abre y seis destinos | PASÓ |
| 768px Escape y foco | PASÓ |
| 768px menú cierra al navegar | PASÓ |
| 768px gesto táctil simulado | PASÓ |
| 768px aviso P02 real | PASÓ |
| 768px modal cierra | PASÓ |
| 768px historia abre | PASÓ |
| 768px reduce motion | PASÓ |
| 768px enlaces internos resuelven | PASÓ |
| 768px sin errores JS ni fallos de recursos | PASÓ |
| Órbita animada y contenida | PASÓ |
| CTA TikTok destino especificado | PASÓ |

## Pendientes y bloqueos

| Prueba | Estado |
|---|---|
| Carga file:// y servidor localhost por navegación Chromium | BLOQUEADO POR DEPENDENCIA (ERR_BLOCKED_BY_ADMINISTRATOR) |
| Integración y regresión del repositorio actual | BLOQUEADO POR DEPENDENCIA (DNS y copia histórica no materializable) |
| Destino externo TikTok realmente accesible, perfil y estado LIVE | NO PROBADO; URL coincide con contrato |
| Dispositivos físicos y Safari/Firefox | NO PROBADO |
| Zoom 200%, lector de pantalla, auditoría completa WCAG AA y contraste de todos los estados | NO PROBADO |
| Rendimiento real, carga HTTP y despliegue | NO PROBADO |
| P02–P04, WhatsApp, pago y reservas | BLOQUEADO POR DEPENDENCIA |
| Reproducción de video auténtico | BLOQUEADO POR DEPENDENCIA |
| Fidelidad exacta de logo, tipografía, hero y efectos | FALLÓ como criterio de equivalencia exacta; pendiente fuente artística |

El gesto táctil se probó mediante eventos TouchEvent simulados, no en hardware. Los enlaces internos se comprobaron por existencia de destinos; no se prueba navegación real externa. Capturas en preferencia de movimiento reducido para estabilidad. Se comprobó animación activa y overflow CSS en una instancia separada; no se auditó visualmente cada frame. La revisión de capturas detectó espacios faltantes en títulos móviles y borde abrupto del fondo hero, corregidos antes de repetir las comprobaciones. No declarar P01 FINAL.