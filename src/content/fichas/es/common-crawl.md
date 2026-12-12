---
titulo: "Common Crawl"
descripcion: "Archivo público con petabytes de páginas rastreadas desde 2008. Su índice dice si una URL fue copiada y dónde está la copia, sin cuenta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Common Crawl es una organización que **rastrea la web de forma periódica y publica los datos de forma abierta**
(el corpus se recoge desde 2008). Cada rastreo («crawl») tiene un identificador del tipo `CC-MAIN-2026-47` y contiene páginas
guardadas en archivos WARC, además de metadatos.

No es una herramienta para «ver una web antigua» como la Wayback Machine. Es una **fuente de datos** pensada para
análisis a gran escala. En OSINT sirve para:

- Comprobar si una URL concreta estuvo en el rastreo y recuperar su contenido de entonces.
- Listar **todas las URL conocidas de un dominio** (`*.example.org`) sin tocar el servidor de la organización.
- Descargar solo un trozo de un archivo gigante, sin bajarte el rastreo entero.

## Instalación

No se instala nada para consultar el índice: es una API web en [index.commoncrawl.org](https://index.commoncrawl.org/).
Para pedir contenidos basta `curl`. Para trabajos grandes, la propia organización explica cómo acceder desde
Amazon S3 o por HTTPS en su guía de inicio. Lee también sus condiciones de uso antes de automatizar peticiones.

## Ejemplo práctico

Caso: quieres saber si `example.com` aparece en el rastreo de noviembre de 2026 y ver qué guardó.

1. Consulta el índice del rastreo `CC-MAIN-2026-47`:

   ```bash
   curl -s "https://index.commoncrawl.org/CC-MAIN-2026-47-index?url=example.com&output=json&limit=3"
   ```

   Cada línea es una copia. Lo importante: `url`, `timestamp` (aquí `20261106154953`), `status` (200), `filename`
   (el archivo WARC), `offset` y `length` (dónde empieza y cuánto ocupa la copia dentro de él).

2. Pide solo ese fragmento. Se suma `length` al `offset` y se resta 1:

   ```bash
   curl -s -r 690524623-690525620 \
     "https://data.commoncrawl.org/crawl-data/CC-MAIN-2026-47/segments/1793958566771.27/warc/CC-MAIN-20261106152147-20261106182147-00865.warc.gz" \
     | gunzip | head -c 700
   ```

   Sale la cabecera WARC (`WARC-Target-URI: https://www.example.com/`, la fecha, la IP del servidor) y la respuesta
   HTTP guardada.
3. Para listar un dominio entero, usa un comodín y los campos que quieras:
   `?url=*.example.org&output=json&fl=url,status,mime`.

Los valores de `offset` y `length` cambian con cada consulta: copia los que te devuelva el índice.

## Requisitos y limitaciones

- Es un rastreo, no un archivo completo: una página puede no estar, o estar solo en algunos rastreos.
- Hay un índice por rastreo: para buscar una URL a lo largo del tiempo debes consultar varios.
- Los archivos son enormes; trabaja con peticiones por rango y filtros.
- El contenido sigue perteneciendo a sus autores y las condiciones de uso de Common Crawl se aplican a tus usos.

## Errores frecuentes

- **El índice responde «No Captures found»** → esa URL no está en ese rastreo. Prueba con otro identificador o con
  `url=example.com/*`.
- **Obtienes datos ilegibles** → el fragmento está comprimido con gzip: pásalo por `gunzip`.
- **Error o lentitud** → es un servicio gratuito y compartido. Espacia las consultas y evita peticiones en paralelo.
- **Falta contenido en la copia** → el rastreo guarda el HTML y no siempre las imágenes ni lo que carga JavaScript.

## Alternativas

La Wayback Machine ofrece una interfaz para navegar por copias antiguas de una página y es mejor para ver «cómo se
veía». Common Crawl gana cuando necesitas **listas masivas** o procesar muchas páginas con un programa. Waybackpack
automatiza la descarga de copias desde la Wayback Machine.
