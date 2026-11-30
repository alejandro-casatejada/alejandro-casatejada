# Fitness Tracker (PWA)

Archivos: `index.html`, `styles.css`, `app.js` (toda la app), `pwa.js` + `sw.js` (sin conexión), `manifest.webmanifest`, `icons/`, `_headers` (Netlify) y `.well-known/assetlinks.json` (plantilla).

## 1. Subir a Netlify
1. Entra en app.netlify.com/drop y crea una cuenta gratuita (si no, la web se borra en 1 hora).
2. Arrastra la carpeta completa (la que contiene index.html). Te dará una URL https://….netlify.app
3. Abre la URL en el móvil: ya funciona como web y puedes «Añadir a pantalla de inicio».

## 2. APK con PWABuilder
1. pwabuilder.com → pega tu URL → Start.
2. Package for stores → Android → elige un ID de paquete (ej. com.tunombre.fitness) → firma «New» → Generate.
3. Descarga el zip: contiene el APK y la clave (.keystore). **Guarda la clave y su contraseña.**

## 3. Quitar la barra de direcciones (opcional)
Abre `.well-known/assetlinks.json`, cambia `PON_AQUI_TU_ID_DE_PAQUETE` por tu ID y `PON_AQUI_LA_HUELLA_SHA256` por la huella SHA-256 de tu clave (viene en el zip de PWABuilder), y vuelve a arrastrar la carpeta a Netlify.

## Actualizar la app
Edita los archivos, cambia el número de `V` en `sw.js` (ft-v3 → ft-v4) y arrastra la carpeta de nuevo a Netlify (Deploys → Drag and drop). La app instalada se actualiza sola.
