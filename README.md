# Cine Colombia - Proyecto web académico

Proyecto web desarrollado como práctica de **HTML, CSS y JavaScript**, inspirado visualmente en una plataforma de cine.

> Este proyecto es académico y no corresponde al sitio web oficial de Cine Colombia.

## Descripción

El proyecto contiene diferentes secciones relacionadas con una experiencia de cine, incluyendo cartelera de películas, cine alternativo, productos de comida, multiplex y una simulación de inicio de sesión.

## Funcionalidades

- Visualización dinámica de películas consumidas desde una API externa.
- Clasificación de películas en diferentes secciones según su año.
- Navegación entre varias páginas HTML.
- Sección de comidas con carga de bebidas, perros y crispetas desde archivos JSON.
- Manejo de errores durante la carga de archivos JSON.
- Simulación académica de inicio de sesión mediante JavaScript y Promesas.
- Sección de multiplex con ubicaciones mostradas en la interfaz.
- Uso de Font Awesome para iconos de redes sociales.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Fetch API
- JSON
- Font Awesome

## Estructura principal

```text
pruebacss2/
├── css/
│   ├── alternativo.css
│   ├── cineplex.css
│   ├── comida.css
│   ├── style.css
│   └── style2.css
├── htmls/
│   ├── cinealtermnativo.html
│   ├── cineplex.html
│   ├── comida2.html
│   ├── index.html
│   ├── index2.html
│   └── registro.html
└── js/
    ├── bebidas.json
    ├── comida.js
    ├── crispetas.json
    ├── peliculas.js
    ├── perros.json
    └── usuario.js
```

## Inicio del proyecto

La página principal del proyecto se encuentra en:

`pruebacss2/htmls/index2.html`

Para que las solicitudes realizadas con `fetch()` funcionen correctamente, se recomienda ejecutar el proyecto mediante un servidor local en lugar de abrir los archivos directamente con `file://`.

## Nota sobre el inicio de sesión

El inicio de sesión incluido en este proyecto es únicamente una **simulación con fines académicos**. Las credenciales se encuentran definidas localmente en JavaScript y no existe un backend ni un sistema real de autenticación.

## Autor

**Juan David Pérez Anaya**

Proyecto realizado como parte de mi proceso de aprendizaje en desarrollo web.
