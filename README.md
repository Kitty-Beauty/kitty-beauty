# Kitty Beauty

Sitio web de una sola página para Kitty Beauty, en Guararí, Heredia.

## Tecnologías

HTML5, CSS3 y JavaScript vanilla. No se usan frameworks ni dependencias de npm.

## Ver el sitio localmente

Se puede abrir `index.html` directamente en un navegador moderno. Para servirlo en local desde la carpeta del proyecto, también se puede usar Python (si ya está instalado):

```powershell
python -m http.server 8000
```

Después, abrí `http://localhost:8000`. El mapa se carga al llegar a su sección y necesita conexión a internet.

## Estructura

- `index.html`: contenido semántico y metadatos.
- `css/styles.css`: variables de diseño, componentes y reglas responsive.
- `js/main.js`: datos confirmados del negocio, enlaces y funciones de interfaz.
- `assets/img/`: copias WebP optimizadas de fotografías permitidas.
- `assets/logo/`: copia sin cambios del logotipo JPEG oficial.
- `assets/icons/`: espacio para SVG propios; los íconos decorativos actuales están en línea en el HTML.
- `public-images/`: fotografías y logotipo originales, conservados intactos.
- `docs/`: especificación UI/UX y notas técnicas.

Los archivos JSX y `package.json` se conservan como material inicial sin uso en la página estática. No se requiere ejecutar npm.
