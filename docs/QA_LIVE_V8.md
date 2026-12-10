# Productos del LIVE · V8.0

Pantalla de revisión en `productos-del-live.html`. Hereda la navegación VC-NAV-001, enlaza con las secciones de la landing y usa el mismo catálogo que Obras destacadas. La rama de trabajo es `feature/p01-v13-responsive-fidelity`. El remoto comprobado usa guion, `marcketingdigital-cloud/vibracion-cinetica`. GitHub Pages publica desde `main:/`. Base de este cambio: `e6dba72`. Stack: HTML, CSS y JavaScript estáticos, sin dependencias nuevas.

## Mapa

1. Navbar con Producto del LIVE activo.
2. Hero con título, retrato original, paisaje y trazos de luz.
3. Franja de TikTok LIVE, Yape por confirmar y consulta de pagos.
4. Catálogo de Productos y filtros.
5. Kit Espiral Cinético destacado y tres productos secundarios.
6. Franja Arte, movimiento y viajes, personalización y contacto.
7. Cierre con paisaje andino.

`catalog-data.js` guarda los datos comerciales y el contacto configurable. `productos-del-live.css` contiene los tokens y la composición de la ruta. `app.js` reutiliza filtros, fichas y consultas entre catálogo y carrusel. `index.html` mantiene Obras destacadas como segunda pantalla y conecta la navegación a la nueva ruta. `assets-loader.js` evita cargar el taller en páginas que carecen de esa imagen.

## Referencias disponibles y comparación visual

Se comparó con la composición 16:9 adjunta, la composición 4:3 del mensaje anterior, la composición 4:5 adjunta y la composición 9:16 adjunta. La maestra independiente VC-LIVE-MASTER-001 y sus recursos fuente separados no están en el checkout. Las versiones quedan para validación del director creativo.

| Formato | Composición verificada | Diferencias con la referencia |
| --- | --- | --- |
| 1920 × 1080 | Barra horizontal, hero panorámico, franja de servicios, filtros junto al título, kit a la izquierda y tres tarjetas a la derecha. | El retrato, su entorno, las imágenes de producto y el cierre paisajístico provienen de los recursos disponibles. El tratamiento de brillo es más contenido. |
| 1440 × 1080 | Se conserva la fila comercial y la composición de cuatro tarjetas con el kit dominante. La franja inferior aparece en el flujo. | El ancho y las proporciones cambian para dar espacio a los textos y los controles. |
| 1080 × 1350 | Kit de ancho completo con imagen y descripción enfrentadas, tres productos debajo. | El catálogo mantiene los degradados azul nocturno/violeta y los bordes rosados, con las fotos existentes. |
| 1080 × 1920 | Navbar compacto, hero con Jorge a la derecha, franja de servicios, filtros en fila propia y kit dominante. A 390 y 430 CSS px, las piezas secundarias pasan a dos columnas. A 360 px pasan a una. | La pantalla usa desplazamiento natural. Se conservan el aviso de disponibilidad y los controles táctiles de 44 px. |

Se reutilizó el retrato VC-JORGE-HERO-001 byte por byte. La foto con sombrero del hero de referencia, la toma aislada exacta del kit, el paisaje panorámico de esa composición y las capas textiles no están disponibles como archivos fuente. Para esta revisión se usaron el original autorizado de Jorge, el paisaje derivado existente, los recortes ilustrativos y la foto original de Cusco. No se generaron recursos de reemplazo. Los SHA-256 de hero, taller y Cusco coinciden con el manifiesto de identidad. El cierre recorta la foto en CSS para el ancho disponible. La iconografía de tienda, filtros y contacto usa trazos SVG y texto de interfaz.

## QA

- **PASÓ** navegador Chromium en 1920 × 1080, 1440 × 1080, 1080 × 1350 y 1080 × 1920; capturas de ventana y página completa.
- **PASÓ** anchos adicionales 360, 390, 430, 768, 820, 1024 y 1280 CSS px. Sin desbordamiento horizontal ni errores de JavaScript o recursos en la matriz.
- **PASÓ** orden de navegación, destino activo, apertura del menú con teclado, cierre con Escape y retorno de foco.
- **PASÓ** orden y precios S/ 40, S/ 50, S/ 35 y S/ 60; filtros Todos, Kits, Esculturas, Lámparas y Decoración; cuatro fichas, consultas, cierre y retorno de foco.
- **PASÓ** acceso desde P01, segunda pantalla de Obras, carrusel y diálogo original de Péndulos y Mandalas.
- **PASÓ** comprobación de los destinos de enlace en el DOM. El perfil de TikTok es el canal existente del proyecto. La operación externa de TikTok, dispositivos físicos y lectores de pantalla quedan **NO PROBADOS**.
- **BLOQUEADO** WhatsApp comercial, Yape, otros cobros e inventario real hasta confirmar esos datos. El número de WhatsApp está vacío en `catalog-data.js`. Cuando se configure un número internacional verificado, el enlace incluye el producto en el mensaje. No se procesan compras en la revisión.
- **PENDIENTE** aprobación visual y despliegue. El PR es de revisión y Pages conserva la fuente de producción.

Evidencias en [docs/evidence/live](evidence/live/). Los PNG con sufijo `viewport` corresponden al tamaño de ventana y los de sufijo `completa` incluyen toda la página.

La URL pública existente respondió en la verificación de Pages con el título de P01 `V7.0-RC01`, que es la etiqueta antigua presente en el HTML público. La pantalla LIVE se verificó en la vista previa de la rama de revisión.
