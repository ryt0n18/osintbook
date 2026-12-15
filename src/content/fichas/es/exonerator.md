---
titulo: "ExoneraTor"
descripcion: "Servicio del Tor Project que indica si una IP fue un nodo de la red Tor en una fecha concreta. Útil para interpretar registros de conexión."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

ExoneraTor responde a una pregunta concreta: ¿había un **relay** de Tor en esta dirección IP en esta fecha? Un relay es un nodo de la red Tor. El servicio guarda un histórico de las IP que formaron parte de la red y registra si ese nodo permitía salir hacia Internet abierta en aquel momento.

Lo mantiene Tor Metrics, el área de métricas del Tor Project.

En una investigación sirve para interpretar registros: si un servidor anotó una conexión desde una IP, puedes comprobar si esa IP era un nodo de Tor el día de la conexión.

## Instalación

No hay nada que instalar ni clave de API. Se usa en `https://metrics.torproject.org/exonerator.html`, que pide una dirección IP y una fecha.

## Ejemplo práctico

Un servidor de pruebas anotó una conexión desde `192.0.2.1` el 1 de diciembre de 2026. Quieres saber si esa IP era un nodo de Tor ese día.

1. Abre la consulta con los datos ya rellenados:

```text
https://metrics.torproject.org/exonerator.html?ip=192.0.2.1&timestamp=2026-12-01&lang=en
```

2. Lee el resultado en la propia página. Si aparece un nodo para esa IP y fecha, esa dirección formó parte de la red Tor. Si no aparece, no hay registro.

No mostramos salida: la respuesta se carga en la página en el navegador y con `curl` no la pudimos leer. Usamos una IP reservada, así que el resultado esperable es que no haya registro.

## Requisitos y limitaciones

- Gratuito y sin cuenta.
- Solo responde sobre el pasado: la base guarda registros por día, no el estado actual de la red.
- Un nodo de Tor en un registro indica que la conexión probablemente viene de una persona que usa Tor, no del operador del nodo. El propio servicio lo advierte, y el Tor Project no conserva registros del tráfico que pasa por la red.
- Muchas personas comparten la misma IP a través de nodos o pasarelas. Un resultado positivo no identifica a nadie por sí solo.

## Errores frecuentes

- **No aparece el nodo para una IP que sí usó Tor** → el servicio puede guardar la IP de salida y la de registro por separado. Consulta las dos si las conoces.
- **La fecha no se acepta** → el campo espera una fecha en formato `AAAA-MM-DD`.
- **Usas el resultado como prueba definitiva** → es un dato de apoyo. Antes de sacar conclusiones sobre alguien, contrástalo con otras pruebas.

## Alternativas

Para ver qué servicios expone una IP hoy, Shodan y Censys son el enfoque adecuado, aunque no dicen nada sobre Tor. Para el estado actual de la red Tor, las métricas públicas del propio proyecto son el complemento natural.
