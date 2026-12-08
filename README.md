# Pixel & Persona · Guía de Diseño UX/UI

Sitio web desarrollado para el **Parcial 2** de **Desarrollo de Software V**
(Universidad Tecnológica de Panamá · Facultad de Ingeniería de Sistemas Computacionales).

- **Temática:** 12. Diseño de Experiencia de Usuario e Interfaces (UX/UI)
- **Estudiante:** Nathan Andreve · Cédula 8-1050-702 · Grupo 1GS124
- **Profesor:** Ing. José Javier Chirú F.
- **Sitio publicado (GitHub Pages):** https://nathan4n.github.io/Parcial2/
- **Repositorio:** https://github.com/Nathan4n/Parcial2

## Páginas

| Página | Contenido |
|---|---|
| `index.html` | Portada, ruta de aprendizaje, datos que muestran la importancia del diseño y cita. |
| `fundamentos.html` | Qué es UX y UI, tabla comparativa, cinco planos de Garrett y panal de Morville. |
| `proceso.html` | Doble Diamante, etapas del Design Thinking, niveles de fidelidad y métodos de investigación. |
| `principios.html` | 8 reglas de oro de Shneiderman, 10 heurísticas de Nielsen, su aplicación en el sitio y cuestionario. |
| `herramientas.html` | Herramientas filtrables por categoría, accesibilidad (WCAG) y glosario. |
| `video.html` | Video explicativo UX vs UI con preguntas guía. |
| `creador.html` | Reseña e imagen del creador y detalles del proyecto. |
| `404.html` | Página de error personalizada. |

Todas las páginas comparten **encabezado (header)**, **barra de navegación (navbar)** y
**pie de página (footer)** con una breve reseña e imagen del creador.

## Estructura de archivos

```
Parcial2/
├── *.html          páginas del sitio
├── css/
│   └── estilos.css hoja de estilos externa (autoría propia)
├── js/
│   └── script.js   menú móvil, filtro, cuestionario y botón "volver arriba"
└── IMG/            ilustraciones SVG propias e imágenes del sitio
```

## Contenidos del Módulo III aplicados

- **CSS externo** enlazado con `<link>` en todas las páginas.
- **Selectores:** universal, etiqueta, clase, ID, agrupación, descendiente, hijo directo (`>`),
  atributo (`a[target="_blank"]`, `input[type="radio"]`) y pseudoclases (`:link`, `:visited`, `:hover`, `:active`, `:focus`).
- **Unidades:** `px`, `%`, `em`, `rem`, `vw`, `vh`.
- **Fuentes y textos:** `font-family`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-transform`.
- **Colores y fondos:** hexadecimal, `background-image` con `background-size: cover`.
- **Modelo de caja:** `margin`, `padding`, `border`, `border-radius`, `box-sizing: border-box`.
- **display:** `block`, `inline-block` (etiquetas), `none` (menú y botón).
- **Flotamiento:** `float` en imágenes de *Fundamentos* y `clear: both`.
- **overflow:** tablas con `overflow-x: auto` y glosario con `overflow: auto`.
- **Posicionamiento:** `relative` + `absolute` (números de tarjetas, sticker), `fixed` (botón volver arriba), `sticky` (encabezado y barra lateral).
- **Flexbox** (encabezado, tarjetas, botones) y **CSS Grid** (portada, columnas `2fr 1fr`, rejillas).
- **Diseño híbrido** (`width: 92%; max-width: 1140px; margin: 0 auto`) e **imágenes flexibles**.
- **Media queries** en 1024px, 768px y 480px.

## Principios de usabilidad

El diseño aplica las ocho reglas de oro de Shneiderman y las diez heurísticas de Nielsen.
La tabla "¿Cómo se aplican en este sitio?" de `principios.html` detalla cada caso.

## Cómo verlo en local

Abrir la carpeta en Visual Studio Code y abrir `index.html` en el navegador
(o usar la extensión *Live Server*).
