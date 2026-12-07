---
titulo: "SunCalc"
descripcion: "Calcula la posición del sol y la longitud de las sombras en cualquier lugar y fecha. Sirve para averiguar a qué hora se tomó una foto."
actualizada: 2026-12-05
---

## Qué es y para qué sirve

SunCalc es una web que dibuja sobre un mapa **por dónde pasa el sol** en un lugar y un día concretos: a qué hora
sale y se pone, a qué altura está sobre el horizonte y desde qué dirección ilumina. Si le das la altura de un
objeto, te dice además **cuánto mide su sombra** y hacia dónde apunta.

En OSINT se usa para la **cronolocalización**: estimar cuándo se tomó una foto o un vídeo a partir de las sombras.
Si sabes dónde se hizo la imagen, la dirección y la longitud de las sombras delatan la hora aproximada y a veces
también la época del año. También ayuda en la **geolocalización**: si la sombra apunta hacia un lado, la cámara
miraba en una dirección concreta y eso descarta lugares.

- **Altitud**: la altura del sol sobre el horizonte, en grados (0° es el horizonte y 90° está justo encima).
- **Azimut**: la dirección desde la que llega el sol, en grados desde el norte (90° es el este, 180° el sur y
  270° el oeste). La sombra apunta justo al lado contrario.

La mantiene Torsten Hoffmann, que también publica MoonCalc para la luna. Es gratuita y se financia con anuncios y
donaciones.

## Instalación

No hay que instalar nada ni crear cuenta: entra en [suncalc.org](https://www.suncalc.org), busca el lugar en el
mapa y elige fecha y hora en la parte de arriba.

Para guardar o compartir una consulta, la dirección de la página guarda todos los datos con este formato, según
la [documentación del autor](https://www.torsten-hoffmann.de/apis/suncalcmooncalc/link_en.html):

```text
https://www.suncalc.org/#/latitud,longitud,zoom/AAAA.MM.DD/HH:MM/altura_objeto/tipo_mapa
```

El tipo de mapa es un número: `0` OpenStreetMap, `1` satélite de Esri, `2` OSM Humanitario y `3` callejero de
Esri.

## Ejemplo práctico

Nos llega una foto de la Puerta del Sol de Madrid presentada como «tomada al atardecer del 21 de junio de 2026». En
ella sale una farola de unos 2 m cuya sombra mide algo menos de vez y media su altura y apunta hacia el oeste.

Abrimos SunCalc con el lugar, la fecha, una hora de tarde y un objeto de 2 m:

```text
https://www.suncalc.org/#/40.4169,-3.7036,17/2026.06.21/18:00/2/1
```

Resultado de la prueba (horas de Madrid, con horario de verano):

```text
18:00 → altitud 40,58°, azimut 267,64° (sol al oeste), sombra de 2,34 m hacia el ESTE
10:00 → altitud 34,25°, azimut 86,98° (sol al este),   sombra de 2,94 m hacia el OESTE
Salida del sol 06:44 · puesta 21:48
```

Por la tarde, la sombra apuntaría al este. En la foto apunta al oeste y mide casi 1,5 veces la farola, que es lo
que pasa hacia las **10 de la mañana**. Así que la foto no es del atardecer. Para afinar, mueve la hora con el
deslizador hasta que la sombra del mapa coincida en dirección y longitud con la de la imagen.

En el menú tienes también **Reverse Calculation**: le das la altitud y el azimut del sol y te devuelve en qué
fechas y horas se dan en ese lugar.

## Requisitos y limitaciones

- Necesitas saber **dónde** se hizo la foto. Primero geolocaliza la imagen y después usa SunCalc.
- La medida de la sombra solo es fiable en **suelo llano** y con objetos verticales. Las cuestas, las escaleras y la
  perspectiva de la cámara la deforman.
- Usa **proporciones** (sombra ÷ altura) medidas en la propia foto, no centímetros de la pantalla.
- La misma sombra se repite en **dos fechas** al año, una a cada lado del solsticio. Si no sabes el día, tendrás
  dos respuestas posibles.
- Un día nublado no da sombras nítidas y la técnica no sirve.
- La web lleva anuncios y pide permiso para usar cookies de publicidad al entrar: puedes ajustarlo en «Manage options».

## Errores frecuentes

- **La hora sale desfasada una o dos horas** → SunCalc usa la zona horaria del lugar del mapa, con su horario de
  verano. Comprueba la zona que muestra junto a la hora antes de comparar con la hora de la foto.
- **La sombra apunta al lado contrario de lo esperado** → el azimut es la dirección *del sol*. La sombra va justo
  al revés (suma o resta 180°).
- **No coincide ninguna hora** → revisa la altura que pusiste. Si no sabes cuánto mide el objeto, compara
  proporciones con algo de tamaño conocido, como una puerta o una persona.
- **El enlace compartido abre otro sitio** → la dirección se cortó al copiarla. Asegúrate de que incluye todo lo
  que hay detrás de `#/`.

## Alternativas

SunCalc es la referencia para calcular sombras a mano porque junta en una misma pantalla el mapa, la trayectoria
del sol y la longitud de la sombra. Si lo que no sabes es el lugar y tienes la fecha y la hora, hay herramientas
que hacen el camino inverso y proponen zonas del mundo donde esa sombra es posible. Para la luna, usa MoonCalc, del
mismo autor.
