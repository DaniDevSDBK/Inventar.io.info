# Publicar Inventar.io en Hostinger

El sitio es estático: no necesita Node, base de datos ni proceso de servidor. El archivo de entrada es `index.html` y las imágenes están dentro de `assets/`.

## Subida

1. En Hostinger, abre **hPanel → Sitios web → Administrar → Administrador de archivos**.
2. Entra en `public_html` del dominio o subdominio donde quieras publicar la página.
3. Sube `index.html` y la carpeta `assets` conservando su estructura. Si ya hay un `index.html`, guarda una copia antes de reemplazarlo.
4. Activa HTTPS para el dominio desde hPanel y abre la URL pública para comprobarla en móvil y escritorio.

También puedes subir estos mismos archivos por SFTP. No hace falta ejecutar `start.ps1`, Docker ni comandos de build para esta página.

## Capturas reales

La página muestra seis espacios expresamente marcados como **Captura real pendiente**; son marcadores y no representan pantallas de la aplicación. Para reemplazarlos, guarda capturas limpias con datos ficticios (sin nombres, correos, dominios, QR funcionales ni información de clientes) en:

- `assets/screenshots/panel.png`
- `assets/screenshots/productos-variantes.png`
- `assets/screenshots/almacenes-escaneo.png`
- `assets/screenshots/reservas-movimientos.png`
- `assets/screenshots/estadisticas.png`
- `assets/screenshots/carta-precios.png`

Después, sustituye cada bloque `.capture-placeholder` correspondiente en `index.html` por una etiqueta de imagen, por ejemplo:

```html
<img src="assets/screenshots/panel.png" alt="Panel de inventario con acciones rápidas" />
```

Mantén textos alternativos descriptivos y no uses datos reales de clientes en material público. Conviene revisar cada captura antes de publicarla.

## Vídeo opcional

Para mostrar la demo, coloca un MP4 llamado `demoInventario.mp4` junto a `index.html` en `public_html`. La página lo detecta y activa el reproductor. Usa únicamente un entorno aislado y datos ficticios. El vídeo será público y descargable desde el navegador una vez publicado; no incluyas credenciales, datos personales ni información privada.

## Contacto

El botón de correo ya está configurado para `danidevsdbk@gmail.com`. Los enlaces de portfolio y LinkedIn están ocultos mientras no se configure una URL pública en el objeto `contactLinks`, al final de `index.html`.
