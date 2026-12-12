---
titulo: "TimelineJS"
descripcion: "Crea líneas de tiempo interactivas con fechas, texto e imágenes desde una hoja de cálculo o un JSON. Útil para ordenar los hechos de una investigación."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

TimelineJS es una herramienta de código abierto del Knight Lab (Universidad Northwestern) para crear **líneas de
tiempo interactivas** que se incrustan en una web. Cada evento es una diapositiva con fecha, titular, texto y, si
quieres, un medio (imagen, vídeo, mapa, tuit…). Abajo hay una barra de navegación con todos los eventos.

En una investigación sirve para **ordenar lo que has averiguado**: cuándo se registró un dominio, cuándo se publicó
una foto, cuándo se borró una cuenta. Al forzarte a poner fecha a cada hecho, detecta lagunas y contradicciones.
Además, el resultado es presentable.

## Instalación

Hay dos caminos, según la documentación oficial:

- **Herramienta de autoría** en [timeline.knightlab.com](https://timeline.knightlab.com): copias su plantilla de
  hoja de cálculo de Google, rellenas las filas y publicas la hoja. La herramienta te da el código para incrustar.
- **Con JavaScript**: cargas el CSS y el script desde su CDN, y creas la línea con `new TL.Timeline(...)` pasando
  un JSON o la dirección de la hoja. El detalle está en su documentación de integración.

La versión actual del paquete es la 3.9.13 y el código está en el repositorio oficial de Knight Lab.

## Ejemplo práctico

Caso: reconstruyes la historia de un dominio ficticio, `example.com`, para un informe.

1. Copia la plantilla de hoja de cálculo que enlaza la herramienta de autoría.
2. Cada fila es un evento. Rellena el año (obligatorio), y mes y día si los sabes, además de un titular y un texto.
   Ejemplo: 2026, marzo, 1: «Se registra el dominio»; 2026, mayo, 10: «Primera copia en un archivo web».
3. Deja la primera fila de tipo `title` como portada, con el título del caso.
4. Publica la hoja en la web (archivo, compartir, publicar) y pega su dirección en el paso 2 de la herramienta.
5. Copia el código de inserción en tu informe o en una página.

Si prefieres JSON, esta estructura mínima crea la misma línea:

```js
var datos = {
  title: { text: { headline: "Caso ficticio", text: "Línea de tiempo de ejemplo" } },
  events: [
    { start_date: { year: 2026, month: 3, day: 1 }, text: { headline: "Se crea el dominio", text: "example.com registrado" } },
    { start_date: { year: 2026, month: 5, day: 10 }, text: { headline: "Primera captura", text: "Copia guardada en un archivo web" } }
  ]
};
window.timeline = new TL.Timeline("t", datos);
```

Con esa estructura, la página muestra una diapositiva de título y una por evento, con los marcadores en la barra
inferior.

## Requisitos y limitaciones

- La vía de la hoja de cálculo necesita una cuenta de Google y que la hoja sea pública.
- Los datos de tu investigación quedan en esa hoja o en tu JSON: no subas nada sensible a un documento público.
- Las líneas incrustadas cargan archivos desde el CDN de Knight Lab; sin conexión a él no se ven.
- Es una herramienta de **presentación**: no verifica fechas ni fuentes. Pon la fuente de cada evento en su texto.
- Si cargas el JSON desde otro servidor, ese servidor debe permitir CORS.

## Errores frecuentes

- **La línea sale vacía o con error** → no cambies el texto de la primera fila de la hoja (las cabeceras): la
  herramienta las usa para entender las columnas.
- **Sale una portada rara o dos** → la columna «Type» solo debe llevar `title` en una fila, y nada más en el resto.
- **No carga el JSON** → suele ser CORS si está en otro servidor. Sírvelo desde el mismo sitio que la página.
- **Los eventos no se ordenan como esperabas** → comprueba que cada fila tiene el año y que usas números.

## Alternativas

Si solo necesitas una lista cronológica para ti, una hoja de
cálculo ordenada por fecha basta; TimelineJS compensa cuando quieres **mostrarla** a otras personas.
