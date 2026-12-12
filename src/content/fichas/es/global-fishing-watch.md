---
titulo: "Global Fishing Watch"
descripcion: "Mapa de la actividad pesquera y del tráfico marítimo a partir de datos AIS y satélite. Sirve para estudiar zonas de pesca y reservas marinas."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Global Fishing Watch es una plataforma de una organización sin ánimo de lucro que muestra en un mapa el movimiento de
barcos a partir de datos de radiobaliza AIS y de imágenes de satélite. Su mapa señala qué embarcaciones parecen estar
pescando, en qué zonas y durante qué fechas, y permite filtrar por tipo de barco, bandera o área.

En una investigación sirve para estudiar la pesca ilegal o no declarada, comprobar si una zona protegida recibe
actividad, o seguir los patrones de un puerto a lo largo de un año. Es una fuente útil para periodistas y para
equipos de conservación.

Como con cualquier dato de localización, conviene recordar que los barcos son de personas o empresas. Los datos sirven
para entender la actividad, no para afirmar, por sí solos, que alguien ha cometido una infracción.

## Instalación

No hay nada que instalar. Abre el mapa en el navegador. Funciona mejor en Chrome o Firefox, porque necesita WebGL.
Para guardar vistas o usar algunas funciones avanzadas basta con crear una cuenta gratuita. La web también ofrece
APIs y conjuntos de datos descargables para quien trabaja con código.

## Ejemplo práctico

Quieres revisar la actividad pesquera en una zona marina protegida de ejemplo. Como caso general, sin buques concretos:

1. Abre el mapa y activa la capa de actividad pesquera (las zonas en las que los datos indican pesca).
2. Ajusta el rango de fechas con el control de tiempo inferior, por ejemplo un trimestre.
3. Selecciona la zona protegida y observa en qué meses se concentra la actividad.
4. Anota las conclusiones sin señalar a ningún barco: la pregunta es la zona, no la embarcación.

No mostramos salida, porque el mapa cambia con cada fecha y una captura podría identificar a barcos reales.

## Requisitos y limitaciones

- Los datos AIS dependen de que el barco emita su posición. Algunos barcos apagan el transmisor, y eso aparece como un hueco.
- La clasificación de «pesca» es un cálculo sobre los datos, no una observación directa; puede equivocarse.
- Los datos tienen retraso: los más recientes pueden no estar aún disponibles.
- Las APIs tienen su propia documentación y condiciones de acceso, que conviene leer antes de usarlas.

## Errores frecuentes

- **El mapa no carga**: el navegador no tiene WebGL activo. Actívalo en la configuración o prueba con otro navegador.
- **No aparecen barcos en una zona**: puede que no haya señal AIS en esa área o que el filtro de fechas sea demasiado corto.
- **Una embarcación figura como pesquera y no lo es**: la clasificación es estadística. Contrasta con otras fuentes antes de publicar nada.

## Alternativas

VesselFinder ofrece seguimiento AIS de barcos concretos, más orientado a la búsqueda de un buque por nombre o
identificador. Para contexto geográfico y de protección de áreas, OpenStreetMap complementa bien el mapa.
