# Notas técnicas — Kitty Beauty

## Especificación rectora

La referencia aprobada para esta implementación es `Kitty-Beauty-Especificaciones-UI-UX-v1.1.pdf.pdf`, guardada en esta carpeta. Tiene 14 páginas y 16 capítulos numerados. La página pública tiene 11 secciones (header, portada, servicios, alisados, galería, domicilio, reservaciones, testimonios condicionales, ubicación, contacto y pie).

El nombre del PDF termina en `.pdf.pdf`; sus metadatos muestran v1.0, aunque el texto de portada identifica expresamente la v1.1. Se conserva el archivo recibido y se usa el contenido de portada v1.1 como guía.

## Arquitectura

- HTML5 semántico en `index.html`.
- CSS3 mobile-first en `css/styles.css`.
- JavaScript sin frameworks en `js/main.js`.
- Sin dependencias de npm ni paso de compilación.
- Datos confirmados, enlaces y mensajes de WhatsApp centralizados en el objeto `BUSINESS` del JavaScript.

Los archivos originales `src/App.jsx`, `src/main.jsx` y `package.json` permanecen en el repositorio, pero no se enlazan desde la página ni participan en su ejecución. Se conservaron para poder verificar primero la nueva versión.

## Imágenes

Los originales permanecen en `public-images/`. Las fotografías permitidas se exportan como WebP en `assets/img/`, con nombres que identifican servicio, nombre real del archivo y ancho. Ft7 y Ft11 tienen recortes derivados para encuadrar el trabajo; los originales no se modifican. `assets/logo/kitty-beauty-logo.jpeg` es una copia binaria del JPEG oficial.

No se publican Ft1, Ft2, Ft6 ni Ft13: las dos primeras y Ft13 mantienen marcas de terceros, y Ft6 contiene un personaje protegido. Las fotos aprobadas para esta versión son Ft3, Ft4, Ft5, Ft7, Ft8, Ft9, Ft10, Ft11, Ft12 y Ft14.

## Datos y decisiones de contenido

Solo se usan servicios, precios, horario, anticipación, formas de pago, ubicación, redes y área de domicilio confirmados en la sección 2 de la guía. No aparecen testimonios, FAQ, duración, políticas de cancelación, tarifa de domicilio, datos de SINPE ni descripciones o promesas de alisados que están pendientes.

El titular y apoyo de portada propuestos, los colores #FBECF3 y #722232, y las adaptaciones de logotipo también están marcados como propuesta o pendientes. No se incorporan. La página utiliza #FFF8FA como fondo principal y tonos confirmados de la paleta.

## Accesibilidad y rendimiento

- Idioma `es-CR`, enlace para saltar al contenido, un H1 y jerarquía semántica.
- Menú móvil con estado accesible, cierre por Escape y retorno de foco.
- Filtros de galería con `aria-pressed`; ampliación con diálogo nativo y retorno de foco.
- Foco visible, áreas táctiles de al menos 44 px y adaptación a `prefers-reduced-motion`.
- Imágenes con dimensiones, `srcset`, `loading="lazy"` (excepto la primera foto de portada) y formatos WebP.
- Mapa de Google Maps creado al aproximarse a la sección de ubicación.
- Tipografías Cormorant Garamond y Nunito solicitadas al CDN de Google Fonts con `display=swap`, pues el proyecto no trae archivos de fuente locales.

## Pendientes antes de publicar

Según la sección 15 de la guía: confirmar tarifa o método final para el domicilio; alcance de acabados básicos y límites de uñas; datos y publicación de SINPE; logotipo transparente y adaptaciones; derechos de las imágenes con marca; descripción y cuidados de alisados; políticas de reserva; duración; cobertura por servicio; atención en el local y nomenclatura de la zona; clasificación Gel X de las fotos; aprobación del vino #722232, rosa #FBECF3 y los textos propuestos. No se presenta como pendiente ningún dato que ya aparece confirmado en la sección 2.
