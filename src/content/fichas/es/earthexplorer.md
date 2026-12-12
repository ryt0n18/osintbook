---
titulo: "EarthExplorer"
descripcion: "Buscador del USGS de Estados Unidos para imágenes de satélite y aéreas, como Landsat: búsqueda por zona y fecha, y descarga con cuenta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

EarthExplorer es el buscador de datos geoespaciales del **Servicio Geológico de Estados Unidos (USGS)**. Permite
buscar imágenes de satélite (como las de la serie Landsat) y aéreas, y descargarlas. No es un mapa: es un catálogo
de escenas con su fecha, su zona y su nubosidad.

En una investigación sirve para:

- Conseguir **imágenes de satélite con fechas anteriores** de una zona, para ver cómo ha cambiado el terreno.
- Comprobar la **situación de una zona** en una fecha concreta, por ejemplo para contrastar un vídeo o una foto
  con lo que se veía desde el espacio ese día.
- Medir cambios en **obras, incendios o deforestación** comparando escenas de años distintos.

Es un servicio público de Estados Unidos, así que sus datos cubren todo el mundo, pero la oferta depende del satélite
y de la zona.

## Instalación

No hay nada que instalar. Se usa en el navegador, en `earthexplorer.usgs.gov`. Para descargas grandes, el USGS ofrece
una aplicación de descarga masiva, también desde el navegador.

## Ejemplo práctico

Quieres ver cómo cambió una zona entre dos fechas, por ejemplo una carretera nueva en un lugar de ejemplo:

1. Entra en EarthExplorer y define el área: puedes escribir un nombre, unas coordenadas o dibujar la zona en el mapa.
2. Pon el rango de fechas, por ejemplo de 2018 a 2024, y filtra por nubosidad. Una escena con muchas nubes no sirve
   para comparar el terreno.
3. Revisa los resultados. Cada escena muestra su fecha y su vista previa.
4. Inicia sesión para descargar. Si no tienes cuenta, regístrate con tus propios datos; el registro es gratuito.
5. Abre las dos escenas en un visor de imágenes o en un SIG y compara la misma zona.

No hemos podido ejecutar la búsqueda con una cuenta, porque la descarga exige registro; por eso no se muestra una
salida y estos son solo los pasos.

## Requisitos y limitaciones

- Buscar puede hacerse sin cuenta, pero **descargar y encargar escenas exige iniciar sesión**. El registro es
  gratuito, con datos propios; no conviene usar datos de otra persona para crearla.
- Las escenas de Landsat son grandes: varios cientos de megabytes cada una. Planifica el espacio en disco.
- La oferta de imágenes depende del satélite, de la zona y de la fecha. Algunas zonas tienen pocas escenas sin nubes.
- Es un servicio de un gobierno con sus propias condiciones de uso; léelas antes de publicar imágenes.

## Errores frecuentes

- **No aparecen resultados** → amplía el rango de fechas o sube el porcentaje de nubosidad admitido. Una zona puede
  tener pocas escenas sin nubes.
- **Puedes ver la escena pero no descargarla** → necesitas haber iniciado sesión.
- **La descarga se corta** → las escenas son grandes. Usa una conexión estable o la descarga masiva.
- **Las imágenes no se parecen a las de Google Earth** → son de satélites distintos, con resolución, ángulo y fecha
  diferentes. No esperes la misma nitidez.

## Alternativas

Google Earth tiene imágenes históricas de muchas zonas con una interfaz más sencilla, aunque sin el acceso directo a
las escenas originales. OpenStreetMap sirve para ubicar lugares y calles, pero no ofrece imágenes de satélite con
fechas antiguas.
