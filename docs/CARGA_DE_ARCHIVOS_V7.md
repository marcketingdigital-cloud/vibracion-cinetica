# Completar V7.0 sin perder las imágenes de Jorge

## Estado
Rama de preparación: `release/p01-v7-fidelidad`.
El despliegue de V7.0 aún no está publicado. La rama `main` conserva V3.4.

## Cargar los archivos
1. Descargar y descomprimir `VC_P01_V7_FIEL.zip` suministrado en ChatGPT.
2. En GitHub, elegir la rama `release/p01-v7-fidelidad` (NO `main`).
3. En la raíz del repositorio, seleccionar **Add file → Upload files** y subir juntos:
   - `index.html` (al nivel raíz),
   - la carpeta `assets` completa (imágenes originales y recortes ilustrativos),
   - opcionalmente `MANIFIESTO_IDENTIDAD.json`, `QA_REPORT.md`.
4. Comprobar que GitHub muestra `assets/1000495981.png`, `assets/1000495982.png`, `assets/1000495983.webp`. No renombrar ni comprimir por separado.
5. Hacer **Commit changes** en la misma rama de revisión.

## Verificaciones
Comparar hashes SHA-256 con `docs/DEPLOY_P01_V7_CHECKLIST.md`. Cargar y probar las cuatro imágenes de P01 (hero, experiencias, Cusco y galería) en navegador. Evaluar que P01 V7 es parcial: P02, P03, P04, cobro y WhatsApp comercial no están implementados.

**No fusionar el PR ni actualizar la página publicada hasta comparar la pantalla con la referencia y dar conformidad explícita de producción.**
