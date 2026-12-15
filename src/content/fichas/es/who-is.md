---
titulo: "Who.is"
descripcion: "Consulta de dominios: quién lo registró, con qué registrador, cuándo caduca y qué servidores DNS usa, sin cuenta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Who.is es una web que consulta los datos de registro de un dominio o de una dirección IP. Usa los protocolos WHOIS y
RDAP, que son los que guardan los registros públicos de dominios, y añade consultas de DNS y un historial de cambios.

En una investigación sirve para:

- Ver con qué **registrador** se dio de alta un dominio y en qué fechas se creó, se actualizó y caduca.
- Localizar los **servidores DNS** que lo sirven, que a veces revelan el proveedor de alojamiento.
- Comparar el registro actual con el historial: cambios de registrador o de servidores de nombres.

La consulta básica es gratuita. El servicio también ofrece informes de pago, historial ampliado y alertas por
nuevos dominios parecidos a uno que te interese.

## Instalación

No hace falta instalar nada: entra en [who.is](https://who.is/), escribe el dominio y pulsa buscar. Para
consultas automáticas, la web tiene además una API con un plan gratuito, que se configura desde su cuenta.

## Ejemplo práctico

Quieres saber quién gestiona un dominio que aparece en un anuncio. Usamos `example.com`, el dominio reservado
para ejemplos, y buscamos su ficha en Who.is. Resumen de la consulta:

```text
Domain: example.com
Registrar: RESERVED-Internet Assigned Numbers Authority
Created: August 14, 1995
Expires: August 13, 2027
Nameservers: elliott.ns.cloudflare.com, hera.ns.cloudflare.com
Status: clientDeleteProhibited, clientTransferProhibited, clientUpdateProhibited
```

Qué te dice cada campo:

- El **registrador** y las fechas indican cuándo se creó el dominio y cuándo vence el registro. Un dominio muy
  reciente, que caduca pronto o que cambió hace poco merece más comprobaciones.
- Los **servidores de nombres** muestran el proveedor de DNS. Aquí son de Cloudflare.
- Los **estados** (`clientTransferProhibited`, etc.) indican bloqueos que impiden cambios sin el permiso del
  registrador.

Si el propietario aparece como «REDACTED FOR PRIVACY» o similar, los datos de contacto están ocultos por un servicio
de privacidad. Entonces el historial y las consultas DNS suelen dar más pistas que el registro.

## Requisitos y limitaciones

- La consulta básica no pide cuenta. Los informes premium, las consultas de historial ampliadas y la API son de pago
  o tienen límites en el plan gratuito.
- Los datos de contacto del titular pueden estar ocultos o ser de un servicio de privacidad.
- El registro refleja lo que el registrador ha publicado. No prueba quién usa realmente el dominio.
- El historial depende de lo que el servicio haya guardado, y sus fechas pueden ser incompletas.

## Errores frecuentes

- **«Redacted for privacy» en lugar del titular** → el dominio usa un servicio de privacidad. Mira el historial o
  los servidores DNS, y contrasta con otras fuentes.
- **El dominio no aparece como registrado** → puede estar libre, haber caducado o estar escrito mal. Revisa la
  ortografía y la extensión (`.com`, `.es`…).
- **Datos que no coinciden con lo que ves en la web** → el registro y el sitio pueden estar gestionados por
  personas o empresas distintas. Anota las fechas de cada consulta.
- **La consulta por IP da un bloque de direcciones y no un equipo** → las IP las gestiona un proveedor, no el
  propietario del dominio. Es la información esperada.

## Alternativas

DNSdumpster te ayuda a mapear los registros DNS de un dominio, algo que complementa el registro. Para un
análisis de certificados y subdominios, crt.sh es más útil que el registro del dominio.
