---
titulo: "YouTube Geofind"
descripcion: "Busca vídeos de YouTube con ubicación (geoetiquetados) por zona, tema o canal, y los muestra en un mapa. Gratis, de código abierto y sin instalar nada."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

YouTube Geofind es una web sencilla para encontrar vídeos de YouTube que llevan una **geoetiqueta**: una ubicación guardada por quien subió el vídeo. Muchos vídeos no la tienen, así que la herramienta sirve sobre todo para filtrar los que sí la llevan.

Tiene tres formas de buscar. Por **ubicación**: un punto del mapa, un radio y un periodo de tiempo. Por **tema**: palabras clave, para comprobar si esos vídeos tienen geoetiqueta. Y por **canal**: revisa las subidas de uno o varios canales y muestra en el mapa las que están geoetiquetadas.

En una investigación sirve para verificar un vídeo que dice grabarse en un lugar, o para ver si un canal tiene vídeos con ubicación en una zona concreta. El autor la presenta como herramienta de OSINT, y su código está publicado en GitHub bajo licencia MIT.

## Instalación

No hay que instalar nada: se usa en la web, en [mattw.io/youtube-geofind](https://mattw.io/youtube-geofind/). Si quieres ejecutarla en tu equipo, el repositorio incluye en su fichero `BUILD.md` las instrucciones para compilarla y arrancarla.

No hay comandos de terminal que copiar. Los resultados se ven en el mapa y se pueden exportar a CSV.

## Ejemplo práctico

Imagina que quieres comprobar si un canal propio, o uno que tengas autorización para revisar, ha publicado vídeos desde una zona concreta:

1. Abre la búsqueda por canal y pega la URL o el identificador del canal.
2. Lanza la búsqueda. La herramienta revisa las subidas del canal en busca de geoetiquetas.
3. Revisa los resultados en el mapa. Desde cada resultado puedes abrir la herramienta hermana YouTube Metadata, que muestra los datos del vídeo y de su autor.
4. Si necesitas trabajar con la lista, exporta los resultados a CSV y guárdalos junto a las notas de tu investigación.

Para la búsqueda por ubicación, el proceso cambia: marcas un punto en el mapa, eliges el radio y el periodo, y la herramienta devuelve los vídeos geoetiquetados dentro de esa zona.

Esta ficha no incluye salida real: no se ha ejecutado la búsqueda sobre un canal concreto. Los pasos son los que describe la propia herramienta y su repositorio.

## Requisitos y limitaciones

- No necesitas cuenta para usar la web. La página no indica que haga falta una clave de API para el uso normal.
- Solo encuentra lo que está publicado con geoetiqueta. Que no aparezca un vídeo no significa que no exista.
- La geoetiqueta la pone quien sube el vídeo, así que puede ser errónea. Trátala como un dato a verificar, no como prueba.
- Muchos canales no tienen ningún vídeo geoetiquetado, y en esos casos la búsqueda sale vacía.

## Errores frecuentes

- **La búsqueda no devuelve nada** → prueba con un radio mayor o un periodo más amplio. Es normal que muchos canales no tengan vídeos con ubicación.
- **El canal no se reconoce** → pega la URL completa o el identificador del canal, no solo su nombre.
- **El mapa no muestra vídeos que sabes que existen** → solo aparecen los que tienen geoetiqueta.
- **Un vídeo aparece en un lugar que no cuadra** → la geoetiqueta la puso quien lo subió. Contrasta la ubicación con el contenido del vídeo, con mapas y con otras fuentes.

## Alternativas

Si tienes una **imagen fija** y no un vídeo, [Picarta](https://picarta.ai) intenta estimar el lugar a partir de lo que se ve. Para comprobar la posición del sol en una escena, [SunCalc](https://www.suncalc.org) hace ese cálculo sin depender de metadatos. Elige YouTube Geofind cuando el punto de partida es un canal o un tema en YouTube.
