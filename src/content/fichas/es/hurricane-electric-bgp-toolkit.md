---
titulo: "Hurricane Electric BGP Toolkit"
descripcion: "Web gratuita para ver a qué red (AS) pertenece una IP o un prefijo, quién lo anuncia en internet y qué nombres DNS aparecen asociados a esa dirección."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

El BGP Toolkit de Hurricane Electric es una web que muestra cómo está **enrutado** internet: a qué sistema autónomo (AS, la identificación de una red o proveedor) pertenece una IP, qué bloques de direcciones anuncia cada red y quién tiene relación con quién en las rutas.

En una investigación sirve para saber **quién administra una dirección**: el proveedor o la organización que anuncia ese bloque, su país de registro y los prefijos que controla. Esa información sale de los anuncios públicos de BGP, el protocolo con el que las redes se indican mutuamente por dónde llegar a cada dirección.

Es un servicio gratuito de una empresa de conectividad. No requiere cuenta.

## Instalación

No hay nada que instalar. Entra en bgp.he.net y escribe una IP, un prefijo (por ejemplo `1.1.1.0/24`) o un número de AS (por ejemplo `AS13335`). Las consultas se pueden hacer también directamente por URL, como `https://bgp.he.net/ip/1.1.1.1`.

## Ejemplo práctico

Queremos saber quién anuncia la IP `1.1.1.1`, el DNS público de Cloudflare:

1. Abre `https://bgp.he.net/ip/1.1.1.1`.
2. En la cabecera aparece el nombre DNS asociado (`one.one.one.one`) y el anuncio: la IP forma parte del prefijo `1.1.1.0/24`, anunciado por el AS13335, **Cloudflare, Inc.**
3. Un aviso indica que la dirección tiene más de 1000 equipos asociados. Es una pista de que sirve a muchos sitios a la vez, no a una sola máquina.
4. En la pestaña de DNS aparecen los nombres que apuntan a esa IP en sentido inverso (registros PTR).

La prueba muestra un punto importante: la lista de nombres de la pestaña DNS es enorme y mezcla dominios sin relación entre sí, muchos de ellos de dudosa reputación. Esos nombres no indican que la organización los controle; solo que alguien configuró ese registro.

## Requisitos y limitaciones

- Para saber quién anuncia un prefijo, es un buen punto de partida, pero el titular real de la dirección puede estar en la pestaña de WHOIS o en los registros regionales (RIR).
- La información de rutas refleja el estado de BGP en el momento de la consulta; los prefijos cambian.
- Los registros PTR los controla quien administra el bloque de IP, no el dueño de cada dominio. Un nombre inverso puede ser falso o antiguo.
- Es una herramienta de lectura: no escanea ni prueba nada en los equipos consultados.

## Errores frecuentes

- **La pestaña WHOIS dice que los datos no están disponibles** → es temporal; repite la consulta más tarde o consulta el WHOIS del registro regional.
- **Una IP aparece sin anuncio propio** → está dentro de un prefijo más grande. Busca el prefijo que la contiene.
- **El nombre inverso no coincide con el dominio** → el PTR lo configura quien administra la IP y puede no coincidir con el nombre web. Compruébalo con un DNS directo.

## Alternativas

Para ver la red y el proveedor de una IP también sirve la geolocalización de IP2Location, aunque da una ubicación aproximada, no la red que la anuncia. Para ver servicios abiertos en esas direcciones, Shodan es la opción complementaria.
