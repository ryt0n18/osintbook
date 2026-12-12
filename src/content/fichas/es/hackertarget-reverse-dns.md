---
titulo: "HackerTarget Reverse DNS Lookup"
descripcion: "Herramienta web y API que devuelve el nombre DNS asociado a una IP (registro PTR), también para rangos de direcciones o para buscar dominios."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

La búsqueda de DNS inverso de HackerTarget devuelve, para una dirección IP, el **nombre de equipo** que tiene configurado en su registro PTR (el DNS «al revés»: de IP a nombre). Acepta también un rango de direcciones en notación CIDR, como `1.1.1.0/24`, o un nombre de dominio para buscar qué entradas inversas lo mencionan.

En una investigación sirve para ver **cómo se nombran** las máquinas de una red: un registro inverso puede revelar el proveedor que aloja el equipo o un patrón de nombres de una organización. Como los registros PTR los configura quien administra la IP, el resultado indica lo que esa persona puso, no necesariamente la identidad real del equipo.

Es un servicio web gratuito con límites de uso; no pide cuenta para las consultas básicas.

## Instalación

No hay nada que instalar. Se usa desde el navegador en `https://hackertarget.com/reverse-dns-lookup/`, o desde la línea de comandos con la API, que se consulta con `curl`.

## Ejemplo práctico

Queremos saber qué nombre tiene configurado la IP `8.8.8.8`, el DNS público de Google:

```bash
curl -s "https://api.hackertarget.com/reversedns/?q=8.8.8.8"
```

Resultado de la prueba (12 de diciembre de 2026):

```
8.8.8.8 dns.google
```

Para comparar, consultamos una dirección de documentación (`192.0.2.1`, reservada para ejemplos) con la misma orden:

```bash
curl -s "https://api.hackertarget.com/reversedns/?q=192.0.2.1"
# No PTR records found
```

Si tienes una lista de IP, puedes consultarlas una a una en la API. Ten en cuenta que el plan gratuito tiene un tope diario de consultas.

## Requisitos y limitaciones

- **Tope de uso**: según su propia página, el plan gratuito permite 50 consultas al día y hasta 500 resultados por consulta. Más uso requiere una membresía de pago.
- Los rangos de IP se limitan a 254 direcciones (un `/24` o menor).
- La búsqueda por dominio usa una base de datos de registros inversos precalculada, así que puede estar desactualizada. Para una IP concreta, la consulta es en tiempo real.
- Un nombre inverso no prueba quién es el dueño del dominio ni que el equipo sea de esa organización.

## Errores frecuentes

- **«No PTR records found»** → la IP no tiene registro inverso configurado. Es normal en muchas direcciones; no implica que no exista el equipo.
- **Un rango devuelve pocos resultados** → revisa que el rango no supere los 254 equipos; los rangos mayores no se admiten.

## Alternativas

DNSDumpster descubre registros DNS de un dominio, incluidos nombres de subdominios, algo distinto de mirar qué nombre tiene una IP. Para una visión más amplia de un dominio, combina ambas consultas con los certificados que muestra crt.sh.
