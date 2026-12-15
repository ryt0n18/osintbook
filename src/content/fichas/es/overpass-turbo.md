---
titulo: "Overpass Turbo"
descripcion: "Editor web para consultar los datos de OpenStreetMap y ver en el mapa lo que encuentra. Gratuito, con un asistente para empezar sin programar."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Overpass Turbo es una web para buscar elementos en OpenStreetMap, el mapa abierto y colaborativo. Lanzas una consulta
a la API Overpass, que devuelve puntos, caminos, edificios y otros elementos con sus etiquetas, y la web los dibuja
sobre el mapa.

En una investigación sirve para:

- Localizar todos los elementos de un tipo en una zona, por ejemplo todos los museos de un municipio.
- Revisar qué etiquetas tiene un elemento y compararlas con lo que ves en otra fuente.
- Comprobar si un dato, como una red eléctrica o un camino, aparece en el mapa o falta.

## Instalación

No hay que instalar nada: abre overpass-turbo.eu en el navegador. Su código está en GitHub, bajo licencia MIT, por si
quieres alojar tu propia copia.

## Ejemplo práctico

Quieres ver los museos que hay en un radio de 5 km alrededor de la Puerta del Sol, en Madrid.

1. Abre overpass-turbo.eu y pulsa **Wizard** en la barra superior.
2. Escribe `tourism=museum` y, en el mismo asistente, indica la zona «Madrid».
3. Pulsa **Run**. Los museos encontrados aparecen como puntos sobre el mapa.

La misma búsqueda en Overpass QL, el lenguaje completo, sería:

```
[out:json][timeout:25];
node["tourism"="museum"](around:5000,40.4168,-3.7038);
out;
```

La consulta busca nodos con la etiqueta `tourism=museum` a menos de 5000 metros (`around:5000`) del punto dado.

Sin salida: el servidor público de Overpass API estaba saturado cuando se preparó esta ficha, así que aquí no se muestra
una salida. Estos son los pasos.

## Requisitos y limitaciones

- Necesita conexión a internet y un navegador moderno.
- Los datos son de OpenStreetMap, que edita la comunidad. Pueden estar incompletos, desactualizados o mal etiquetados.
- El servidor de Overpass API es compartido y tiene límites de tiempo. Las consultas en áreas muy grandes suelen fallar.
- El asistente (Wizard) usa una sintaxis propia y simplificada. Para consultas más complejas hace falta Overpass QL.

## Errores frecuentes

- **Aparece «timeout» o «runtime error»** → reduce el área o sube el valor de `timeout`. Las áreas enormes agotan el tiempo.
- **No aparece nada en la zona** → el elemento puede estar etiquetado de otra forma. Revisa las etiquetas en openstreetmap.org.
- **El asistente no entiende tu búsqueda** → escribe la consulta directamente en Overpass QL, como en el ejemplo.
- **Un resultado no coincide con la realidad** → los datos son colaborativos. Contrasta con otra fuente antes de darlo por bueno.

## Alternativas

Para ver el mapa de OpenStreetMap sin consultas, usa OpenStreetMap directamente. OpenInfraMap usa los mismos datos
para mostrar solo la red eléctrica, de telecomunicaciones, de gas y de petróleo.
