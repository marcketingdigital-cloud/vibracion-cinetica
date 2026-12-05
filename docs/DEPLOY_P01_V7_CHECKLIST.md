# P01 V7.0 — Preparación de despliegue (NO PUBLICADO)

Estado: **BLOQUEADO POR RECURSOS BINARIOS**. Esta rama conserva la versión V3.4 en `main` y documenta el proceso sin sustituir el sitio.

## Fuente aprobada
- Pantalla maestra: `1000495944.png` (composición).
- `assets/1000495981.png`: Jorge hero, SHA-256 `d5aa30cdd955f795b375e04faa613e3ca89a1f9507dbb427d310866b432ca19e`.
- `assets/1000495982.png`: Jorge taller, SHA-256 `39b153fa4101036580630ffe2c6a1471879b6f63d87e2bbd2279963954ff17ce`.
- `assets/1000495983.webp`: Jorge Cusco, SHA-256 `deee1b0a815a2f26a7bdb9e2d0a8b5038e58640332a1e2f4f64907e9b0eb922e`.

## Pasos para el despliegue
1. Abrir esta rama con GitHub Codespaces o VS Code.
2. Incorporar **el contenido** de `VC_P01_V7_FIEL.zip` (el archivo `index.html`, directorio `assets/`, documentos y capturas), de modo que `index.html` quede en la raíz del repositorio. **No subir únicamente el ZIP**: GitHub Pages requiere archivos extraídos.
3. Validar rutas relativas `assets/...`; verificar con `sha256sum` los tres originales, que deben conservarse sin modificaciones.
4. Antes de reemplazar V3.4, guardar un tag/branch de respaldo y revisar las funcionalidades existentes que podrían perderse, especialmente video, comunidad y cualquier flujo activo.
5. Revisar y documentar que V7.0 sólo implementa P01; P02–P04, WhatsApp comercial y pagos siguen pendientes, sin simulación de éxito.
6. Probar menú, flechas y puntos del carrusel, foco teclado, `prefers-reduced-motion`, enlaces y responsive en 360/390/768/800/1024/1440.
7. Obtener aprobación visual. Recién entonces fusionar a `main`; comprobar Actions y GitHub Pages.

## Protección de identidad y navegación
VC-STYLE-001: Andean Kinetic Glow.
VC-NAV-001, orden exacto: Inicio · Obras · Experiencias · Productos del LIVE · Bitácora · Comunidad.
Secciones P01: Hero, Seis accesos, Obras destacadas, Experiencias, Viajes, Narrativa, Jorge en Cusco, Comunidad.

## QA disponible previo a la publicación
Capturas de ensayo en Chromium: 11/11 recursos desktop, 11/11 tablet horizontal, 10/10 tablet vertical, 9/9 móvil; sin overflow horizontal ni errores JavaScript detectados. En móvil menú y flechas pasaron pruebas básicas. NO se verificó la versión publicada, ni el sistema comercial; no afirmar despliegue V7.0 hasta prueba URL real.

## Precaución
Los archivos de imágenes y el HTML V7.0 aún no se encuentran subidos en esta rama. No realizar merge mientras esa dependencia esté pendiente.