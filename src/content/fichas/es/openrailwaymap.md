---
titulo: "OpenRailwayMap"
descripcion: "Mapa abierto de la red ferroviaria mundial basado en OpenStreetMap: vías, estaciones, metros y tranvías. Útil para planificar rutas y analizar redes."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

OpenRailwayMap es un mapa de la red ferroviaria del mundo construido con datos de OpenStreetMap. Muestra vías,
estaciones, metros, tranvías, funiculares y trenes en miniatura, y distingue por colores el tipo de cada tramo. Es un proyecto libre, con el código publicado bajo licencia GPL-3.0.

En una investigación sirve para comprobar cómo se conecta una zona con la red de trenes, localizar cruces a nivel o
vías en desuso, o preparar un mapa con la red como capa de fondo. Los datos se pueden usar también en programas de
sistemas de información geográfica, como QGIS.

Es una herramienta de bajo riesgo: no trata datos personales. Lo que sí conviene recordar es que el mapa solo es tan
bueno como los datos de OpenStreetMap, que alimentan voluntarios. Un tramo mal etiquetado aparecerá mal aquí.

## Instalación

No hay nada que instalar. Abre el mapa en el navegador. Si quieres usarlo dentro de otra web o programa, puedes
añadirlo como capa de teselas en formato estándar. El proyecto pide que la atribución incluya a OpenStreetMap y a
OpenRailwayMap en cualquier mapa que lo muestre.

## Ejemplo práctico

Quieres ver si una estación de una ciudad de ejemplo está bien conectada con la red regional:

1. Abre el mapa y busca la ciudad, por ejemplo «Zaragoza».
2. Activa la leyenda para distinguir las líneas de alta velocidad de las convencionales.
3. Sigue las vías que salen de la estación y observa si hay cambios de vía o cruces.
4. Para un análisis más detallado, exporta la vista como capa en QGIS, añadiéndola como mapa de teselas tipo XYZ.

Este ejemplo no trata datos de personas, así que no hace falta anonimizar nada.

## Requisitos y limitaciones

- Necesitas conexión a internet para ver el mapa; el uso sin conexión no está disponible de forma directa.
- La actualidad de la información depende de los voluntarios de OpenStreetMap. Una línea cerrada hace poco puede seguir apareciendo.
- Los datos de OpenStreetMap se distribuyen bajo licencia ODbL; al reutilizarlos hay que citar la fuente.

## Errores frecuentes

- **Una vía aparece como activa cuando ya no lo está**: los datos pueden estar desactualizados. Comprueba la etiqueta de la vía en OpenStreetMap.
- **Faltan estaciones pequeñas**: el mapa solo muestra lo que está mapeado en OpenStreetMap. Puedes completarlo tú si conoces la zona.
- **El mapa va lento**: prueba a reducir el zoom o a desactivar capas que no necesites.

## Alternativas

OpenStreetMap muestra la misma base de carreteras y edificios sin la capa ferroviaria detallada. Para mapas de satélite
y comparar cómo ha cambiado una vía con el tiempo, Google Earth Pro sirve como complemento.
