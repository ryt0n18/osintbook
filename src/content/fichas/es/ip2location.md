---
titulo: "IP2Location"
descripcion: "Consulta gratuita que estima el país, la región, la ciudad, el proveedor y el tipo de uso de una dirección IP, con su base de datos de geolocalización."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

IP2Location es una empresa que vende bases de datos de geolocalización de IP y ofrece una **consulta gratuita** en su web. Para una dirección concreta devuelve una estimación del país, la región y la ciudad, además del proveedor (ISP), el dominio asociado y el tipo de uso que tiene esa red: residencial, centro de datos, móvil o de tránsito, entre otros.

En una investigación sirve para dar un **contexto de partida** a una IP que aparece en un registro: si pertenece a un proveedor de servidores o a una conexión doméstica, y en qué zona aproximada se encuentra. Es una estimación, no una dirección postal.

## Instalación

No hay nada que instalar. Desde el navegador, entra en `https://www.ip2location.com/demo` y escribe la IP. También puedes usar directamente la dirección con la IP en la URL, como `https://www.ip2location.com/8.8.8.8`, que muestra el mismo resultado.

Para usar la consulta desde programas, la empresa ofrece su servicio IP2Location.io con clave de API; esa parte no se ha probado en esta ficha.

## Ejemplo práctico

Tenemos en un registro la IP `8.8.8.8` y queremos saber qué dice la base de datos sobre ella:

```bash
curl -s https://www.ip2location.com/8.8.8.8
```

Resultado de la prueba (12 de diciembre de 2026), en sus campos principales:

```
Country:    United States of America [US]
Region:     California
City:       Mountain View
ISP:        Google LLC
Domain:     google.com
Usage Type: (DCH) Data Center/Web Hosting/Transit
```

La lectura: la base de datos sitúa la IP en California, pero el dato útil es el tipo de uso, que indica un **centro de datos**. Eso dice que esa IP pertenece a una infraestructura de Google y no a una persona en esa ciudad. La ciudad es una estimación derivada de la red; no confirma dónde está el equipo.

## Requisitos y limitaciones

- La ubicación es **aproximada**: la base de datos asigna a cada rango una zona, y puede equivocarse, sobre todo en ciudades pequeñas y en redes móviles.
- Una VPN, un proxy o una red corporativa pueden mostrar la ubicación del punto de salida, no la del usuario real.
- El resultado es de la base de datos en el momento de la consulta; los rangos cambian de dueño.
- La consulta web es gratuita y no pide cuenta; el uso intensivo desde programas requiere su servicio de pago o su plan con clave.

## Errores frecuentes

- **La ciudad no coincide con lo que esperabas** → es una estimación. Fíjate antes en el proveedor y el tipo de uso.
- **Aparece «VPN Not Detected» y te fías de ello** → la detección depende de la base de datos; una VPN o un proxy pueden no aparecer.

## Alternativas

Hurricane Electric BGP Toolkit muestra qué red anuncia cada IP, que es un dato más fiable para saber quién la administra. Para ver los servicios que responden en esa IP, Shodan es la herramienta complementaria.
