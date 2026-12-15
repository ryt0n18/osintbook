---
titulo: "ADS-B Exchange"
descripcion: "Mapa de vuelos en tiempo real, con datos sin filtrar de una red comunitaria. Útil para investigar tráfico aéreo; cuidado con las aeronaves privadas."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

ADS-B Exchange es un mapa de aviones en vuelo alimentado por una red de receptores repartidos por el mundo. Cada
avión emite su posición, altitud y velocidad por ADS-B, y esos mensajes los recogen antenas de particulares y empresas
que comparten los datos. La web los muestra tal como los recibe, sin filtrar, y guarda un historial de vuelos.

En una investigación sirve para seguir el tráfico sobre una zona, comprobar si un vuelo llegó o salió de un aeropuerto
o revisar la ruta de un vuelo pasado a partir de una fecha, por ejemplo en periodismo o para verificar un hecho. Cuantas
más fuentes cruces, mejor.

El riesgo está en que el mapa muestra también aeronaves privadas y militares que otros servicios ocultan. Seguir a una
persona por su avión, o sacar conclusiones sobre sus viajes, es una forma de vigilancia. Usa la herramienta para
entender el tráfico aéreo y no para seguir a personas concretas.

## Instalación

No hay nada que instalar. Abre el mapa en el navegador. Para aprovechar la API o los datos de empresa hay productos de
suscripción; la plataforma comunitaria ofrece herramientas para usuarios particulares, según la propia web.

## Ejemplo práctico

Quieres ver el tráfico que pasa sobre una zona concreta, por ejemplo el área del aeropuerto de Barajas (Madrid), un
lugar público y de interés general:

1. Abre el mapa en `globe.adsbexchange.com` y centra la vista en el aeropuerto.
2. Activa la capa de aeronaves en vuelo y observa cuántas aparecen en un rango de altitud bajo, que es lo que aterriza
   o despega.
3. Usa el reproductor de tiempo para ver la actividad de un intervalo, por ejemplo una hora de la mañana.
4. Si necesitas datos de un trayecto pasado, usa el historial de vuelos del menú de datos del mapa.

Así obtienes una idea del flujo de tráfico sin identificar a nadie. No mostramos capturas ni salidas, porque un vuelo
concreto puede llevar a un particular.

## Requisitos y limitaciones

- La cobertura depende de los receptores de la comunidad: hay zonas con poca o ninguna señal, sobre todo en el mar y
  en regiones con pocos colaboradores.
- Un avión que no emite ADS-B, o que apaga su transmisor, no aparece.
- Las posiciones se actualizan con frecuencia, pero el historial puede tener huecos.
- Los datos de propietario o de matrícula no vienen en el mapa: se consultan en otras bases de datos oficiales.

## Errores frecuentes

- **El avión aparece en un lugar extraño**: es un fallo de posición o de receptor. Compara con otra fuente antes de
  sacar una conclusión.
- **Faltan datos de un vuelo**: el historial no siempre incluye el origen o el destino. Cruza con los datos del
  aeropuerto o con un registro oficial.
- **La página no carga bien**: prueba con otro navegador o desactiva el bloqueo de contenido de tu navegador para la web.

## Alternativas

Flightradar24 ofrece un mapa parecido. Mirar los dos ayuda a ver qué aeronaves aparecen en uno y no en el otro.
