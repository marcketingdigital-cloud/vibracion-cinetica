# VIBRACIÓN CINÉTICA — P01 V7.0 EN REVISIÓN

## Contenido
- `index.html`: página responsive construida con los archivos de Jorge sin regeneración.
- `assets/1000495981.png`: fotografía protegida de Jorge para hero.
- `assets/1000495982.png`: fotografía protegida del taller.
- `assets/1000495983.webp`: fotografía original de Jorge en Cusco.
- `assets/p01_referencia_maestra.png`: imagen de composición entregada por el usuario (contiene retratos y etiquetas **anteriores/no aprobados**; se toma como referencia de layout, no de identidad ni de navbar).
- `assets/obra_*.webp`, `assets/cusco.webp`, `assets/valle.webp`, `assets/machu.webp`: RECORTES ILUSTRATIVOS de la referencia maestra, no fotografías de obras verificadas ni activos comerciales definitivos.
- `capturas/`: capturas de Chromium de cuatro viewports; altura de captura extendida para mostrar la página completa.
- `MANIFIESTO_IDENTIDAD.json`: SHA-256 y dimensiones de tres fotografías inalteradas.
- `QA_REPORT.json`: resultado automatizado de evaluación de las cuatro vistas.
- `test_capture.py`: script usado en las pruebas; reescribe las rutas de imágenes **solo en la sesión de prueba** como datos embebidos para sortear un bloqueo local del navegador. No altera el HTML de producción.

## Decisiones explícitas
La pantalla maestra adjunta muestra un navbar previo con `Viajes` y `LIVE` y retratos anteriores. Se aplicó la prioridad más alta de V7.0: imágenes protegidas, luego navbar VC-NAV-001 con exactamente Inicio, Obras, Experiencias, Productos del LIVE, Bitácora, Comunidad. La composición general de la captura maestra se utiliza como guía, no como patrón píxel por píxel.

## Implementado
- Misma P01 responsive en 1440×810, 1024×768, 800×1000 y 390×844.
- Hero: archivo original `1000495981.png`.
- Experiencias: original `1000495982.png`.
- Cusco: original `1000495983.webp`.
- Navbar protegido y menú móvil abrir/cerrar.
- Carrusel de galería ilustrativa con flechas, indicadores, swipe y teclado.
- Botón Órbita Cinética con animación contenida y prefers-reduced-motion.
- CTA hacia TikTok auténtico.
- Consulta del kit copiable; NO hay pedidos enviados ni cobros procesados.

## Pendiente/No representar como real
- Obras ilustrativas: no representan necesariamente inventario real de Jorge.
- P02/P03/P04: no están implementadas como páginas separadas; el enlace Productos del LIVE lleva por ahora a un bloque de información en P01, y debe sustituirse por la ruta comercial final.
- Mensajería WhatsApp comercial: número sin autorización/verificación.
- Medios de pago, stock, envíos: por confirmar.
- Barra de navegación logotipo: aproximación gráfica CSS, no archivo vectorial oficial; sustituir cuando se tenga recurso validado.
- Comparación visual pixel-perfect con original: pendiente de aprobación y ajuste fino.
- Prueba de flujo comercial completo: no se ejecutó.
- Revisión manual completa de WCAG 2.2 AA: pendiente.

## Revisión y ejecución
Extraer ZIP y abrir `index.html` con un servidor local simple (por ejemplo `python -m http.server 8000` dentro de la carpeta) o Live Server en VS Code. Las capturas adjuntas se obtuvieron en Chromium mediante `page.set_content` por el bloqueo administrativo a las URL file://; eso verifica comportamiento en navegador bajo un contexto de pruebas, no una publicación web real.

**No se realizaron cambios en GitHub ni en Google Drive. No se publicó esta versión.**