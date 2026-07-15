# Decisión de diseño — Homepage Árida Restauración Ambiental

**Pregunta que respondió el prototipo:** ¿qué estructura/layout debe tener la
página de inicio?

Se generaron tres variantes estructuralmente distintas (institucional
clásico, técnico dividido, editorial documental) alternables en vivo.

## Veredicto

**Se eligió la variante C — Editorial documental**: hero a pantalla completa
con overlay, testimonio destacado tipo carrusel, servicios como pestañas
interactivas, sección "Acerca de" como banda fotográfica completa, galería en
filmstrip horizontal.

Ya está incorporada como la página real en [src/pages/Home.tsx](src/pages/Home.tsx),
montada desde [src/App.tsx](src/App.tsx). Las variantes A y B y el switcher de
prototipo se eliminaron.

## Pendiente

- Las páginas de Servicios, Acerca de, Contacto y Blog del brief original no
  están construidas — solo la página de inicio.
- Las fotos son de banco de imágenes libre (Unsplash) elegidas por tema, no
  fotografía real del cliente ([src/data/images.ts](src/data/images.ts)).
- Las fuentes Lora/Lato están declaradas en el tema de Tailwind
  ([src/index.css](src/index.css)) pero cargan desde el sistema en vez de
  Google Fonts, porque el entorno de desarrollo usado para el prototipo no
  tenía acceso a internet — antes de publicar hay que cargar las tipografías
  reales (Google Fonts o self-hosted).
- Formularios (contacto, cotización) son visuales únicamente, sin backend.
