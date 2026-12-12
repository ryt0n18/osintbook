---
titulo: "InfoSniper"
descripcion: "Consulta qué país, proveedor y zona aproximada tiene una dirección IP. Útil para entender tráfico sospechoso; no sirve para localizar a personas."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

InfoSniper es un servicio web de **consulta de direcciones IP**. Escribes una IP y la página devuelve la información
pública asociada: país, ciudad aproximada, proveedor de conexión (ISP), número de sistema autónomo (ASN), zona horaria y
una posición aproximada en un mapa.

En una investigación sirve para entender de dónde viene una IP que ha aparecido en un registro: el atacante que intenta
entrar en tu servidor, un bot o un servidor de alojamiento. Ayuda a decidir si vale la pena bloquearla o a qué
proveedor avisar. Es un punto de partida, nunca una prueba.

El riesgo está en lo que la IP **no** dice. Una dirección indica una conexión de red, no a una persona ni su ubicación
exacta. Usarla para localizar a alguien puede llevar a errores graves y a señalar a quien no tiene nada que ver. Además,
la web ofrece un servicio de enlaces de rastreo que muestra en un mapa a quien pulse el enlace. Esta ficha no lo
enlaza ni lo recomienda: rastrear a alguien sin que lo sepa no es una investigación legítima.

## Instalación

No hay nada que instalar. Entra en la web y usa el formulario de la portada. La API y la versión Pro son de pago.

## Ejemplo práctico

En los registros de tu servidor de la red `ejemplo.test` aparece la IP `192.0.2.1`. Quieres saber qué información pública
tiene:

1. Entra en la web y escribe la IP en el campo *IP Address*.
2. Pulsa *Check*.

Salida resumida de nuestra prueba, con la versión gratuita:

```
IPv4 Address   192.0.2.1
Location       n/a
ISP            bloqueado (versión Pro)
ASN            bloqueado (versión Pro)
```

`192.0.2.1` pertenece a un rango reservado para documentación (RFC 5737), por eso no tiene ubicación. Con una IP
pública real, la respuesta sería distinta. Con esos datos, mira también la IP en otras fuentes antes de decidir.

## Requisitos y limitaciones

- No hace falta cuenta para las consultas básicas, pero la versión gratuita tiene un límite diario de consultas.
- En la versión gratuita, parte del detalle (el proveedor, el ASN y el mapa preciso) aparece bloqueado y solo se
  desbloquea con la versión Pro, de pago.
- Una IP cambia de dueño con el tiempo. El resultado refleja quién la tiene ahora, no quién la tuvo antes.
- Distintas bases de datos pueden situar la misma IP en ciudades diferentes. Trata la ciudad como una aproximación.

## Errores frecuentes

- **`Location n/a`** → esa IP no tiene ubicación en la base de datos. Es habitual en rangos reservados como el del ejemplo.
- **El proveedor aparece bloqueado** → es una función de la versión Pro.
- **Ya no puedes consultar** → has agotado el límite diario de consultas gratuitas.
- **Confundes la IP de tu conexión con otra** → al entrar, la página muestra automáticamente la IP de tu propia conexión.
  No es la de la persona que buscas.

## Alternativas

IP2Location y MaxMind GeoIP son también bases de geolocalización de IP. Como cada una ve la red de forma distinta,
conviene consultar más de una antes de sacar conclusiones.
