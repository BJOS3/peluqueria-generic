# Sitio Web — Peluquería Tu Estilo (Melipilla)

## Estructura del proyecto
- `index.html`: Estructura semántica, metadatos SEO locales (`Schema.org` HairSalon) y maquetación Mobile-First.
- `css/styles.css`: Estilos personalizados, variables de color, áreas táctiles mínimas (`44x44px`) y comparativa Antes/Después.
- `js/config.js`: Archivo autoadministrable para modificar precios, servicios, portafolio, horarios y preguntas frecuentes sin tocar la lógica.
- `js/app.js`: Interactividad (pestañas de servicios, filtros de portafolio, lightbox, reserva online en 4 pasos, acordeón FAQ y mapa Leaflet).
- `assets/`: Imágenes optimizadas en formato `.webp` para carga rápida en redes móviles.

## Cómo publicar
1. Sube todo el contenido de esta carpeta a tu hosting (Netlify, Vercel, GitHub Pages o cPanel) con certificado SSL (`HTTPS`) activo.
2. Para conectar el formulario de reservas a una agenda real (ej. AgendaPro o Fresha), reemplaza el bloque `#reservar` en `index.html` por el widget embebido de tu plataforma o ajusta `js/app.js`.
3. Reemplaza las imágenes en `assets/` por fotografías reales tomadas en el salón manteniendo los mismos nombres de archivo.
