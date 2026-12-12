---
titulo: "Yandex"
descripcion: "Buscador ruso con operadores de fecha, idioma y tipo de archivo, y buscador de imágenes propio. Muestra resultados que Google y Bing a veces no dan."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Yandex es un buscador ruso con índice propio, así que puede dar resultados distintos a los de Google y Bing, sobre todo
de webs en ruso y de países de su entorno. Su ayuda oficial documenta estos operadores:

- `mime:` filtra por tipo de archivo: `pdf`, `xls`, `ods`, `rtf`, `ppt`, `odp`, `swf`, `odt`, `odg` y `doc`.
- `lang:` filtra por idioma con el código de dos letras (`lang:en`, `lang:fr`, `lang:ru`).
- `date:` filtra por fecha de publicación: `date:20231001` (un día), `date:>20231001` (después),
  `date:20230101..20231001` (rango), `date:202310*` (un mes) o `date:2023*` (un año).
- `host:` y `url:` limitan a un sitio o dirección; con el nombre principal (`host:archive.org`, no
  `host:www.archive.org`).

Los operadores se escriben después del texto de la búsqueda y se pueden combinar separándolos con espacios.
**Yandex Imágenes** es su servicio para encontrar imágenes y copias o versiones similares de una imagen.

## Instalación

No se instala nada: entra en [yandex.com](https://yandex.com). La interfaz puede cambiar según tu región.

## Ejemplo práctico

Caso: quieres localizar documentos en PDF sobre un tema publicados en un año concreto, en francés.

1. Escribe el tema y añade los operadores: `passeport demande mime:pdf lang:fr date:2023*`.
2. Revisa los resultados y fíjate en el dominio de cada uno.
3. Limita a un sitio concreto: `passeport mime:pdf host:example.org`.
4. Para una imagen de la que quieres saber de dónde sale, abre Yandex Imágenes y súbela o pega su dirección; verás
   copias y versiones similares.
5. Repite la misma búsqueda en Google y Bing y compara qué aporta cada uno.

Al comparar, apunta qué buscador encontró qué, para reproducir la búsqueda después.

## Requisitos y limitaciones

- Algunos resultados no se muestran en ciertas regiones por requisitos legales, según su ayuda.
- El servicio puede pedir una comprobación de «no soy un robot» antes de mostrar resultados. Hazla a mano; no la
  automatices.
- Las imágenes que subes a un buscador las recibe una empresa externa: no subas fotos de terceros que no deban
  difundirse.

## Errores frecuentes

- **El operador no filtra** → colócalo tras el texto y sepáralo con un espacio. Si el operador lleva un espacio,
  sustitúyelo por `%20`.
- **`host:` no devuelve nada** → usa la dirección principal, sin `www.`.
- **`date:` da error** → debe incluir el año; mes y día pueden sustituirse por `*`.
- **Te redirige a una comprobación** → completa la comprobación a mano o prueba más tarde.

## Alternativas

Google y Bing cubren mejor la web occidental y tienen operadores parecidos (`site:`, `filetype:`). La búsqueda
inversa de imágenes también está en TinEye, que se centra solo en eso.
