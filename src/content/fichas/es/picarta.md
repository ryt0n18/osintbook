---
titulo: "Picarta"
descripcion: "Herramienta de IA que estima dónde se tomó una foto a partir de lo que se ve en la imagen, sin depender de los metadatos. Freemium y con cuenta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Picarta es un servicio web que intenta averiguar en qué lugar se tomó una fotografía. Analiza el contenido visual de la imagen (arquitectura, paisaje, vegetación, señales) y propone posibles ciudades y países, con coordenadas GPS y un nivel de confianza sobre un mapa. No necesita que la foto conserve sus datos EXIF ni la ubicación de la cámara.

En una investigación sirve para contrastar una imagen. Si tienes una foto de la que dudas, por ejemplo una que circula con una ubicación que no te cuadra, puedes comprobar si lo que muestra encaja con ese sitio. Es una estimación, no una prueba: úsala como una pista más y confírmala con mapas y otras fuentes.

## Instalación

No hay nada que instalar. Se usa en el navegador desde [picarta.ai](https://picarta.ai) y funciona en ordenador y en móvil. Para obtener el resultado completo, con coordenadas, necesitas una cuenta con búsquedas disponibles. Sin cuenta, la web muestra una vista previa de las ciudades y países más probables.

Picarta también ofrece una API para programadores, con su propio repositorio. Esta ficha se centra en la web.

## Ejemplo práctico

Imagina que quieres comprobar la ubicación de una foto tuya de una calle de tu barrio, antes de publicarla. Pasos, según la guía oficial:

1. Entra en picarta.ai y pulsa *Upload a Photo*, o arrastra el fichero a la caja de subida. También puedes pegar un enlace de imagen. Admite JPG, PNG, WEBP, HEIC, TIFF y DNG.
2. En *Where should we look?* elige *Focus on a country* si tienes una idea del país. Puedes añadir una descripción corta en *Additional context*, por ejemplo «calle de casas bajas en una ciudad costera».
3. Elige el país y, si quieres afinar, una región.
4. Pulsa *Draw search circle*, haz clic en el centro de la zona y arrastra para dar tamaño al círculo. Un toque crea uno de 10 km; el radio máximo es de 25 km.
5. Pulsa *Find photo location* y revisa las coincidencias en el mapa.
6. Compara cada candidato con un mapa real: fíjate en la forma de las calles, el tipo de edificios y las señales, y usa [SunCalc](https://www.suncalc.org/) si la foto tiene sombras para ver si la hora encaja.

Esta ficha no incluye salida: los pasos son los de la guía oficial. Antes de subir una imagen, piensa en lo que enseña. Si aparecen personas identificables, su casa o matrículas, no la subas a un servicio externo sin permiso de quien sale en ella.

## Requisitos y limitaciones

- Cuenta para ver las coordenadas. Las búsquedas tienen un límite (créditos); las que no encuentran nada no los descuentan, según la guía.
- Al subir una imagen aceptas sus condiciones de uso y su política de privacidad. Esa imagen sale de tu equipo y se procesa en el servicio.
- Funciona mejor con escenas exteriores: edificios, paisajes, calles. Interiores o fotos muy genéricas dan resultados pobres.
- Es una estimación con nivel de confianza. Una coincidencia en el mapa no demuestra dónde se tomó la foto.

## Errores frecuentes

- **No aparece ningún resultado** → la guía recomienda dibujar un círculo más grande en la misma zona, o probar otra zona. Puedes repetir la búsqueda sin coste.
- **Solo ves ciudades y países, sin coordenadas** → necesitas cuenta con búsquedas disponibles para ver el resultado completo.
- **La foto no se carga** → comprueba que el formato sea de los admitidos; si la foto viene de un enlace, prueba a subirla desde el fichero.
- **Resultados que no cuadran con lo que ves** → cambia la zona de búsqueda o añade contexto en la descripción. Una zona más pequeña no siempre mejora el resultado.

## Alternativas

Si lo que tienes es un vídeo, la búsqueda de geoetiquetas de [YouTube Geofind](https://mattw.io/youtube-geofind/) parte de otro dato: los vídeos que ya llevan ubicación. Para comprobar la hora y la dirección del sol en la escena, [SunCalc](https://www.suncalc.org/) es un complemento habitual. Picarta es la opción cuando solo tienes la imagen y necesitas una primera hipótesis de lugar.
