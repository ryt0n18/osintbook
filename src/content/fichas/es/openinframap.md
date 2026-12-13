---
titulo: "OpenInfraMap"
descripcion: "Mapa abierto de redes eléctricas, de telecomunicaciones, de gas y de petróleo, construido con datos de OpenStreetMap. Gratuito y de código abierto."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

OpenInfraMap (Open Infrastructure Map) muestra infraestructuras: líneas eléctricas, subestaciones, redes de
telecomunicaciones, gasoductos y oleoductos. Se alimenta de los datos de OpenStreetMap, el mapa abierto que edita
la comunidad, y su código está publicado en GitHub bajo licencia BSD-3-Clause.

En una investigación sirve para:

- Entender cómo se organiza la red eléctrica o de comunicaciones de una zona.
- Comprobar si una infraestructura conocida aparece en OpenStreetMap o falta.
- Distinguir líneas de transporte de líneas de distribución, según las etiquetas del mapa.

## Instalación

No hace falta instalar nada: se usa en openinframap.org. Quien quiera alojar su propia copia encontrará el código en
el repositorio openinframap/openinframap, en GitHub.

## Ejemplo práctico

Quieres ver si las líneas de alta tensión que cruzan la sierra de Guadarrama, al norte de Madrid, aparecen en OpenStreetMap.

1. Abre openinframap.org y desplázate hasta la sierra de Guadarrama. Si ya tienes un enlace de OpenStreetMap de esa zona, cambia el dominio a openinframap.org para llegar al mismo punto.
2. Observa el trazado de las líneas eléctricas. Según las etiquetas de OpenStreetMap, las de transporte se marcan como `power=line` y las de distribución como `power=minor_line`.
3. Abre el mismo punto en OpenStreetMap y comprueba si el dato coincide.
4. Anota la fecha de consulta. Los datos cambian cuando alguien los edita.

No se muestra una salida: el mapa cambia con cada edición en OpenStreetMap, así que estos son los pasos.

## Requisitos y limitaciones

- Necesita conexión a internet y un navegador con JavaScript activado.
- Los datos son colaborativos. Pueden estar incompletos o desactualizados, y una línea puede aparecer mal clasificada.
- Las redes de energía y de telecomunicaciones son infraestructuras sensibles. Úsalo para entender el territorio, no para localizar puntos débiles ni planear daños.

## Errores frecuentes

- **La zona aparece vacía** → puede que no esté mapeada en OpenStreetMap. Revisa el mapa base en openstreetmap.org.
- **No sabes si una línea es de transporte o de distribución** → revisa las etiquetas del elemento en OpenStreetMap; el mapa las usa para colorearlas.
- **La página se queda en blanco** → activa JavaScript en el navegador y recarga la página.

## Alternativas

OpenStreetMap muestra el mapa completo, no solo las infraestructuras. Overpass Turbo permite consultar esos mismos
datos con un filtro propio cuando necesitas un elemento concreto.
