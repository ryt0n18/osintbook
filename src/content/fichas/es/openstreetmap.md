---
titulo: "OpenStreetMap"
descripcion: "Mapa libre y colaborativo con datos abiertos: búsqueda de lugares, consultas avanzadas con Overpass turbo y geolocalización sin cuenta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

OpenStreetMap (OSM) es un mapa del mundo **creado por voluntarios** y publicado con licencia libre. Sus datos (calles,
edificios, comercios, transporte, servicios) se pueden consultar gratis, y muchas herramientas de investigación se
apoyan en ellos.

En una investigación sirve para:

- **Buscar lugares** por nombre o dirección, con el buscador Nominatim, para ubicar un establecimiento o una calle.
- Hacer **consultas avanzadas**, por ejemplo «todas las farmacias a menos de 500 metros de este punto», con
  Overpass turbo. Es muy útil para buscar candidatos cuando intentas geolocalizar una foto.
- Consultar la **historia de edición** de un objeto: quién lo añadió o cambió y cuándo.

Los datos se publican bajo licencia ODbL: puedes usarlos citando a OpenStreetMap y compartiendo las mejoras en las
mismas condiciones.

## Instalación

No hay que instalar nada. El mapa funciona en el navegador en `openstreetmap.org`, y Overpass turbo en
`overpass-turbo.eu`. Si quieres usar las consultas desde un programa, la API de Overpass acepta peticiones HTTP
directas.

## Ejemplo práctico

Una foto muestra la fachada de un museo de Madrid y quieres localizar su nombre oficial y sus coordenadas. Buscamos
el Museo del Prado con la API de búsqueda de Nominatim:

```bash
curl -s "https://nominatim.openstreetmap.org/search?q=Museo+del+Prado+Madrid&format=json&limit=1" \
  -H "User-Agent: osintbook-ficha/1.0"
```

Salida resumida de nuestra prueba:

```json
{
  "class": "tourism",
  "type": "museum",
  "lat": "40.4137925",
  "lon": "-3.6920407",
  "display_name": "Museo del Prado, Paseo del Prado, Jerónimos, Retiro, Madrid, Comunidad..."
}
```

Con esas coordenadas puedes abrir el mapa o lanzar en Overpass turbo una consulta de los edificios cercanos, para
comparar con la foto. El servicio de búsqueda pide identificar tu cliente con un `User-Agent` propio, como en el
ejemplo.

## Requisitos y limitaciones

- Gratuita, sin cuenta para leer. Editar el mapa exige cuenta.
- El buscador público Nominatim tiene **normas de uso**: como máximo una petición por segundo, un `User-Agent`
  identificativo, guardar los resultados en tu lado y evitar un uso intensivo. Para volúmenes grandes, instala tu
  propia copia.
- Overpass turbo tiene una curva de aprendizaje: el lenguaje de consulta (Overpass QL) necesita práctica.
- Los datos son colaborativos: pueden estar incompletos o desactualizados en algunas zonas.

## Errores frecuentes

- **La búsqueda no devuelve resultados** → prueba con menos palabras o con el nombre local del lugar. Nominatim
  distingue mejor las direcciones que los nombres comerciales.
- **La API responde con un error de bloqueo** → suele deberse a un `User-Agent` ausente o a demasiadas peticiones
  seguidas. Añade el identificador y espera antes de repetir.
- **Overpass turbo tarda o no responde** → las consultas amplias saturan el servidor público. Reduce el área y
  filtra por etiquetas más concretas.
- **Un lugar aparece en un sitio que no es el real** → la edición colaborativa puede tener errores. Contrasta con
  imágenes de satélite antes de dar el dato por bueno.

## Alternativas

Google Maps tiene más cobertura de fotos a nivel de calle y de datos de negocios, aunque sus datos no son libres.
Para imágenes de satélite e históricas, Google Earth es la opción más usada. Overpass turbo es la herramienta que
mejor aprovecha OSM para búsquedas complejas.
