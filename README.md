# 🎂 Launane · Repostería de autor

Web de **Launane**, un obrador ficticio de tartas y repostería artesanal. Está hecha con HTML, CSS y JavaScript puro, sin frameworks ni librerías. Tiene un diseño elegante y animaciones cuidadas que respetan la configuración de movimiento reducido del sistema.

![Vista de la web en escritorio y en móvil](docs/captura.webp)

## 🔗 Demo

👉 [Ver la web en vivo](https://bagomezz2-oss.github.io/launane/)

## 📄 Páginas

| Página | Qué incluye |
| --- | --- |
| **Inicio** | Hero con contadores animados, cinta en movimiento, colección de tartas, filosofía, galería con visor y reseñas |
| **Pedidos** | Formulario para diseñar una tarta paso a paso: tipo, raciones, forma, sabores, color, extras y foto de inspiración |
| **Reseñas** | Puntuación global con barras animadas y opiniones de clientes |
| **Contacto** | Datos del obrador, formulario y mapa |

## 🛠️ Tecnologías

- **HTML5 semántico** y formularios accesibles
- **CSS3**: Grid, Flexbox, variables CSS (`--rosa`, `--oro`…), `clip-path`, animaciones y diseño *responsive*
- **JavaScript (vanilla)**, sin dependencias
- Google Fonts (Cormorant Garamond y Jost)

## ✨ Funcionalidades con JavaScript

- **Aparición al hacer scroll** con `IntersectionObserver`, con retardo escalonado entre elementos
- **Contadores animados** (+2.500, 4,9, 100 %) con formato de número español
- **Galería con visor (lightbox)**: se navega con flechas y teclado (← → Esc) y devuelve el foco al cerrar
- **Barra de progreso de lectura** y efecto *parallax* en la imagen principal
- **Inclinación 3D** de las tarjetas al pasar el ratón (solo en dispositivos con puntero)
- **Menú hamburguesa** en móvil, accesible con teclado (`aria-expanded`, cierre con Esc)
- **Respeta `prefers-reduced-motion`**: si el usuario ha pedido menos movimiento, se desactivan las animaciones

## 📁 Estructura

```
launane/
├── index.html
├── pedidos.html
├── resenas.html
├── contacto.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── img/
└── docs/          ← captura para este README
```

## ▶️ Cómo verla en local

No hace falta instalar nada: descarga el repositorio y abre `index.html` en el navegador.

## 👤 Autor

**Tu Nombre** · [LinkedIn](www.linkedin.com/in/brayan-gomez-zapata-142099133) · [GitHub](https://github.com/bagomezz2-oss)

> Proyecto formativo. Launane es un negocio ficticio: los productos, precios, datos de contacto y reseñas son de ejemplo.
