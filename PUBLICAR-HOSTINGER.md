# Publicar Inventar.io en Hostinger

El sitio es estático: no necesita Node, base de datos ni proceso de servidor.

1. En Hostinger, abre **hPanel → Sitios web → Administrar → Administrador de archivos**.
2. Entra en `public_html` del dominio o subdominio donde quieras publicar la página.
3. Sube `index.html` y la carpeta `assets` completa, con su estructura. Si ya hay un `index.html`, guarda una copia antes de reemplazarlo.
4. En `index.html`, cambia la dirección `https://danidevsdbk.github.io/Inventar.io.info/` por la de tu dominio (aparece en `canonical`, `og:url` y `og:image`).
5. Activa HTTPS para el dominio desde hPanel y comprueba la página en móvil y escritorio.
