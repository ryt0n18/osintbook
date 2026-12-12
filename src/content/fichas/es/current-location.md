---
titulo: "Current Location: fotos geolocalizadas en un mapa"
descripcion: "Mapa web con fotos geolocalizadas de Flickr y Wikimedia Commons cerca de un punto. Útil para verificar lugares; cuidado con la privacidad ajena."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Current Location es una web que muestra en un mapa de OpenStreetMap las fotos geolocalizadas de Flickr y Wikimedia
Commons, las observaciones de iNaturalist y los puntos de interés de Wikipedia cerca de tu posición o de un lugar que
elijas. Puedes filtrar por fecha (hoy, últimos 7 o 30 días, el último año, un rango propio) y cambiar el radio de búsqueda,
que por defecto es de 1000 metros.

En OSINT sirve para comprobar si una foto corresponde a un lugar, ver qué hay alrededor de una ubicación o contrastar
una imagen con el entorno real. Pero también permite ver dónde se hicieron fotos en un área concreta, y eso puede
usarse para localizar a una persona. Úsalo para lugares, no para seguir a nadie.

## Instalación

No hay nada que instalar. Abre current-location.com. El navegador te pedirá permiso para usar tu ubicación. Puedes
rechazarlo y escribir un lugar o unas coordenadas en la barra de búsqueda.

## Ejemplo práctico

Verificar un lugar público, como una plaza:

1. Escribe «Plaza Mayor, Madrid» en la barra de búsqueda.
2. Ajusta el radio y el filtro de fechas para ver fotos recientes o antiguas.
3. Pasa el cursor sobre los marcadores de Commons para ver la vista previa. Al abrir una foto verás su título, su autor
   y el enlace al original.
4. Compara la foto que dudas con las de esa zona: edificios, rótulos, perspectiva. Guarda el enlace de origen.

## Requisitos y limitaciones

- Solo muestra fotos que sus autores han publicado con coordenadas. Muchas fotos no las tienen.
- Los resultados de Flickr e iNaturalist dependen del filtro de fechas. Commons y Wikipedia se muestran siempre.
- La búsqueda de lugares usa el servicio Nominatim de OpenStreetMap.
- No hemos encontrado un repositorio público del proyecto. La web no indica un autor concreto.
- La web está en inglés.

## Errores frecuentes

- **No aparecen fotos** → amplía el radio o el rango de fechas.
- **El mapa se centra en otro sitio** → arrastra el globo rojo o haz doble clic en el punto correcto.
- **El permiso de ubicación está bloqueado** → permítelo desde el icono de candado del navegador y recarga, o busca el
  lugar a mano.

## Alternativas

Para otros mapas, Google Maps. Para un mapa abierto con datos editables, OpenStreetMap, que es también la base de
Current Location.
