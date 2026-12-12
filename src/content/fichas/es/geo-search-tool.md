---
titulo: "Geo Search Tool"
descripcion: "Aplicación de YouTube que busca vídeos con coordenadas geográficas cerca de un punto. Necesita tu propia clave de la API de YouTube. Código abierto."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Geo Search Tool es una aplicación web de código abierto que usa la API de búsqueda de YouTube (YouTube Data API v3)
para encontrar vídeos etiquetados con coordenadas geográficas. Dicho de otra forma: busca vídeos que su autor
geolocalizó al subirlos, dentro de una zona que tú eliges.

El repositorio oficial está en GitHub, en la organización de YouTube, y aclara que no es un producto oficial de Google.
Hoy está **archivado**: sin cambios desde mayo de 2021.

En una investigación sirve para:

- Localizar vídeos publicados desde una zona concreta, siempre que el autor haya activado la geolocalización.
- Ver qué se grabó en un lugar en una fecha aproximada, cruzando con otras fuentes.

## Instalación

No hay que instalar nada: puedes abrir la aplicación desde su [página web](https://youtube.github.io/geo-search-tool/search.html),
que el propio repositorio enlaza como demo en directo.

Para buscar necesitas tu **propia clave de la API de YouTube Data API v3**. La generas tú en la consola de Google y la
introduces en la aplicación. No la compartas ni la publiques: quien la tenga puede gastar tu cuota.

Como la aplicación depende de esa clave, aquí no se muestra una salida; estos son los pasos.

## Ejemplo práctico

Quieres ver qué vídeos geolocalizados hay en un punto de referencia, en este caso una plaza de una ciudad ficticia con
coordenadas de ejemplo (latitud 40.4168, longitud -3.7038).

1. Abre la aplicación y pega tu clave de la API de YouTube.
2. Introduce las coordenadas del punto y un radio de búsqueda, por ejemplo 2 km.
3. Lanza la búsqueda y revisa la lista de vídeos: título, canal y fecha de publicación.
4. Abre los vídeos con más relación con la zona y comprueba que el lugar coincide con lo que se ve.
5. Anota las direcciones y fechas de los vídeos que te interesen. Un vídeo geolocalizado no prueba que el autor esté
   en ese punto.

## Requisitos y limitaciones

- Es software libre con licencia Apache-2.0.
- Necesita una clave de la API de YouTube. La API tiene cuotas diarias; si las agotas, la búsqueda deja de funcionar
  hasta el día siguiente.
- Solo encuentra vídeos con geolocalización. Muchos vídeos no la tienen.
- El repositorio está archivado. Si Google cambia la API, la aplicación puede dejar de funcionar sin aviso.
- Busca solo en contenido público y no uses la herramienta para seguir a personas concretas.

## Errores frecuentes

- **Error de clave o de permisos** → revisa que la API de YouTube Data API v3 está activada en tu proyecto y que la
  clave es correcta.
- **Se agotó la cuota** → espera al día siguiente o usa otra clave de tu propio proyecto.
- **Sin resultados** → en esa zona no hay vídeos geolocalizados. Prueba con un radio mayor o con otro punto cercano.

## Alternativas

Esta herramienta no tiene una alternativa idéntica. Para buscar vídeos en YouTube sin API, la búsqueda normal de la
plataforma permite filtrar por ubicación, y para descargar los vídeos encontrados existe yt-dlp, que también está en esta web.
