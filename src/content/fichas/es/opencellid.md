---
titulo: "OpenCelliD"
descripcion: "Base abierta de antenas de telefonía móvil creada por su comunidad. Muestra dónde hay celdas y ayuda a estimar la cobertura. Datos CC BY-SA 4.0."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

OpenCelliD es una base de datos de celdas de telefonía móvil (GSM, CDMA, UMTS, LTE y 5G NR) con su posición
aproximada. Se construye con observaciones de aplicaciones y dispositivos de voluntarios, que registran los identificadores
de las celdas cercanas junto con su posición GPS. Sus datos se publican con licencia CC BY-SA 4.0.

En una investigación sirve para estudiar la cobertura de una zona, comprobar si una antena aparece mapeada, o hacer
análisis espaciales con datos de telefonía. Es un recurso habitual para proyectos de análisis espacial.

El riesgo es medio. Las posiciones de antenas, cruzadas con otros datos, pueden ayudar a estimar dónde está un teléfono,
y los datos proceden de personas que registraron su ubicación. Usa la base para estudiar infraestructura y cobertura,
no para localizar a nadie.

## Instalación

No hay nada que instalar para consultar el mapa: entra en la web y busca una dirección o unas coordenadas. Para descargar
los datos o usar la API necesitas una cuenta gratuita; los desarrolladores deben crear una clave de API.

## Ejemplo práctico

Quieres estudiar la cobertura de una plaza pública de ejemplo, la Puerta del Sol de Madrid, con coordenadas
`40.4168, -3.7038`:

1. En la web, busca las coordenadas en el cuadro de lugar.
2. Activa las capas de celdas y de cobertura del mapa.
3. Cuenta cuántas celdas aparecen en un radio de unos cientos de metros.
4. Anota que los marcadores son ubicaciones estimadas, no antenas confirmadas.

Si usas la API, la consulta por celda sigue el mismo principio: identificadores de red y posición estimada. No mostramos
salida, porque una celda concreta en una zona habitada puede asociarse a personas.

## Requisitos y limitaciones

- Los marcadores son estimaciones. Varias celdas pueden pertenecer a la misma antena física.
- La cobertura depende de la participación de la comunidad: hay zonas bien mapeadas y otras vacías.
- Los datos proceden de medidas de voluntarios y no siempre son exactos. Un estudio de la calidad de los datos ha señalado dudas sobre su precisión.
- La licencia CC BY-SA 4.0 obliga a citar la fuente y a compartir las obras derivadas con la misma licencia.

## Errores frecuentes

- **No aparece ninguna celda en una zona**: falta cobertura de la comunidad. No significa que no haya antenas.
- **Una antena aparece en un lugar distinto**: la posición es estimada. Contrástala con otra fuente antes de usarla.
- **La API responde con error de autorización**: falta la clave o la has copiado mal. Revísala en tu cuenta.

## Alternativas

Para ver la red Wi-Fi de una zona en lugar de la telefonía móvil, WiGLE es el recurso adecuado. Para la red de
carreteras y los edificios que rodean una antena, OpenStreetMap aporta el contexto.
