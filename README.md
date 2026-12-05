# Zoológico FIEC — Proyecto final

## Descripción

Sitio web académico conceptual sobre la biodiversidad de Panamá. Simula el encargo de un cliente ficticio y presenta contenido educativo sobre fauna, conservación y experiencias de aprendizaje. **No representa un zoológico real ni confirma un inventario de animales en cautiverio.**

## Estructura del proyecto

```text
Zoologico_FIEC/
├── index.html
├── nosotros.html
├── especies.html
├── experiencias.html
├── contacto.html
├── confirmacion.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── main.js
├── presentacion/
│   ├── Sustentacion_Zoologico_FIEC.pptx
│   └── Guion_Sustentacion.md
└── README.md
```

## Páginas

1. **Inicio (`index.html`):** presentación del proyecto, menú visual interactivo y sección ilustrativa de tarifas y horarios.
2. **Nosotros (`nosotros.html`):** presentación del equipo, razones para elegir la biodiversidad panameña y propósito educativo.
3. **Especies (`especies.html`):** catálogo de especies con fotografías, fichas informativas, filtros por grupo y búsqueda.
4. **Experiencias (`experiencias.html`):** actividades educativas relacionadas con la observación y el conocimiento de la naturaleza.
5. **Contacto (`contacto.html`):** formulario con validación HTML5 y JavaScript.
6. **Confirmación (`confirmacion.html`):** resumen local de los datos ingresados, con opción de impresión. Es una página complementaria del formulario.

## Para qué sirve cada archivo de código

- `index.html`: contiene la portada, el menú visual de secciones y la sección de tarifas y horarios.
- `nosotros.html`: contiene la presentación del equipo y los apartados informativos sobre el tema elegido.
- `especies.html`: contiene las tarjetas de animales, sus fotografías, las fichas desplegables, el buscador y los filtros.
- `experiencias.html`: contiene las actividades educativas y sus explicaciones desplegables.
- `contacto.html`: contiene los campos del formulario y sus atributos de validación, como `required`, `type="email"` y límites de caracteres.
- `confirmacion.html`: muestra el resumen local del formulario y el botón para imprimirlo.
- `assets/css/styles.css`: reúne los estilos compartidos del sitio. Está organizado por componentes y secciones; al final incluye reglas responsive para pantallas más pequeñas y reglas de impresión.
- `assets/js/main.js`: reúne las interacciones del sitio. Cada bloque empieza con un comentario que identifica su función: navegación móvil, filtros, fichas de especies, menú de Inicio, pestañas de Nosotros, formulario, cursor, calculadora y confirmación.

Las páginas HTML cargan el mismo archivo CSS y el mismo JavaScript externo. Así se evita repetir los estilos y las funciones en cada página.

## Tecnologías

- **HTML5:** estructura semántica y contenido de las páginas.
- **CSS3:** presentación visual, variables de color, Flexbox, CSS Grid, animaciones y adaptación responsive.
- **JavaScript:** menú móvil, menú interactivo de Inicio, pestañas de Nosotros, filtros y búsqueda de especies, calculadora de tarifas, validación del formulario y resumen de confirmación.
- No se utilizan frameworks de CSS o JavaScript.

## Cómo ejecutar el proyecto

1. Extrae la carpeta `Zoologico_FIEC` completa.
2. Abre `index.html` en un navegador moderno, como Chrome o Firefox.
3. Mantén conexión a internet para cargar las fotografías y las tipografías externas.

Para publicar el sitio, sube la carpeta completa a GitHub Pages, Netlify u otro servicio de alojamiento estático.

## Formulario y privacidad

El formulario valida los campos en el navegador. La información se guarda temporalmente en `sessionStorage` para mostrar el resumen en `confirmacion.html`. **No envía correos, no procesa pagos y no guarda información en un servidor o base de datos.**

## Tarifas y horarios

Las tarifas y los horarios de la portada son valores ilustrativos creados para la demostración académica. No representan precios ni horarios de una institución real. La calculadora solo estima un total y no procesa pagos.

## Imágenes y atribuciones

Las fotografías se cargan desde servicios externos y requieren conexión a internet. Antes de reutilizarlas fuera de este proyecto, revisa las condiciones de cada archivo:

- Mariposa *Morpho helenor*: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Morpho_helenor.jpg), licencia indicada en la página del archivo.
- Flor del Espíritu Santo (*Peristeria elata*): [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dove_orchid_Flower.jpg), licencia indicada en la página del archivo.
- Mono cariblanco: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:White-faced_capuchin_in_Panama_01.jpg), licencia indicada en la página del archivo.
- Fondos fotográficos: [Unsplash](https://unsplash.com/), según los recursos enlazados en el HTML y CSS.

Las imágenes del catálogo de especies enlazan a Wikimedia Commons. Comprueba la autoría y la licencia de cada archivo antes de una redistribución independiente.

## Lista de pruebas manuales

- Recorrer las seis páginas y comprobar la navegación.
- Probar el menú móvil en un ancho de pantalla pequeño.
- Abrir y cerrar el menú visual de Inicio.
- Usar las pestañas de Nosotros.
- Buscar especies y filtrar por grupo.
- Abrir y cerrar las fichas informativas de los animales.
- Cambiar tipo y cantidad en la calculadora de tarifas.
- Enviar el formulario vacío y verificar la validación.
- Completar el formulario y comprobar la página de confirmación e impresión.

## Creadores

Kevin Vasquez, Melvin Mendoza y Gabriel Garcia.

## Material de sustentación

La carpeta `presentacion/` contiene una presentación de ocho láminas y un guion oral estimado de cinco a siete minutos.
