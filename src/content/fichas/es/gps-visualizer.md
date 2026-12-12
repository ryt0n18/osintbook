---
titulo: "GPS Visualizer"
descripcion: "Utilidad web gratuita que convierte una dirección en coordenadas GPS y las muestra en un mapa, también en listas. Requiere clave de API propia."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

GPS Visualizer es una colección de utilidades web para trabajar con datos de ubicación. Para la investigación, lo más útil es su **geocodificador**: recibe una dirección o un lugar y devuelve sus coordenadas (latitud y longitud), que puedes pegar después en otro mapa o en tu registro de la investigación.

Hay dos herramientas de geocodificación. El **Quick Geocoder** busca una sola dirección y muestra el resultado en un mapa pequeño con un punto de mira que puedes desplazar para afinar la posición. El **Multiple Address Locator** procesa una lista de direcciones de una sola vez.

En una investigación sirve para pasar de una dirección escrita a un punto sobre el mapa, y para documentar con coordenadas los lugares que aparecen en un caso.

## Instalación

No hay que instalar nada. Se usa en el navegador desde [gpsvisualizer.com](https://www.gpsvisualizer.com). Para el geocodificador necesitas una clave de API gratuita de un proveedor de mapas; la propia página indica cuáles acepta y dónde solicitarla.

## Ejemplo práctico

Supón que tienes que dejar constancia de la posición de una dirección de ejemplo, «Calle Ejemplo 1, Madrid», en el informe de un caso:

1. Abre el Quick Geocoder y escribe la dirección completa, con calle, número, ciudad y país.
2. Introduce la clave de API que hayas obtenido en el campo correspondiente.
3. Lee las coordenadas que aparecen en el recuadro «Center» de la esquina inferior izquierda del mapa.
4. Si el punto no cae en el sitio correcto, desplaza el mapa hasta que el punto de mira esté sobre la entrada del edificio y vuelve a leer las coordenadas.
5. Para varias direcciones, usa el Multiple Address Locator con la lista completa. Revisa cada resultado antes de darlo por bueno.

Esta ficha no incluye salida: no se ha enviado ninguna dirección al servicio. El resultado depende del proveedor de mapas que uses, así que las coordenadas exactas pueden variar.

## Requisitos y limitaciones

- Clave de API propia de un proveedor de mapas. La página indica que es gratuita y que cada proveedor limita el número de consultas diarias.
- Las coordenadas son las que devuelve el proveedor de mapas. Para un punto preciso, ajusta a mano sobre el mapa.
- Busca direcciones y lugares, no empresas ni personas por su nombre: la propia página advierte de que esas consultas no funcionan.
- No es una aplicación de cartografía completa; para ver el terreno o las imágenes satélite, usa otros mapas.

## Errores frecuentes

- **No encuentra la dirección** → escribe la dirección completa, con ciudad y país. Si pones el nombre de un negocio o de una persona, no lo encontrará.
- **Aparece un error de clave o de cuota** → comprueba que la clave está bien escrita y que no has superado el límite diario de consultas del proveedor. Al día siguiente vuelve a intentarlo.
- **El punto cae en la calle de al lado** → el geocodificador ofrece un punto aproximado. Muévelo a mano en el mapa y anota que es una estimación.

## Alternativas

Para comprobar la posición del sol en una escena con sombras, [SunCalc](https://www.suncalc.org) hace ese cálculo a partir de coordenadas y fecha. Si lo que tienes es una foto sin dirección, [Picarta](https://picarta.ai) intenta estimar el lugar a partir de la imagen. GPS Visualizer no busca el lugar por ti: transforma una dirección que ya tienes en coordenadas.
