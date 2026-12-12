---
titulo: "URLVoid"
descripcion: "Comprobador de reputación de dominios y URL que consulta decenas de listas de bloqueo y servicios antimalware en una sola búsqueda."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

URLVoid te dice si un dominio o una URL aparece en listas de bloqueo y en servicios de reputación. Un solo informe reúne las comprobaciones: el número de listas que lo marcan, la dirección IP del sitio, la fecha de registro del dominio y la ubicación del servidor.

Es un primer filtro: antes de abrir un enlace recibido o de seguir un dominio en una investigación, miras si ya está señalado.

## Instalación

No hay nada que instalar. Se usa desde `https://www.urlvoid.com/`, escribiendo el dominio en el formulario. Para consultar directamente un dominio, la URL tiene este formato: `https://www.urlvoid.com/scan/example.com/`.

## Ejemplo práctico

Consultamos el dominio reservado `example.com`. Esta es la información del informe, tal como se mostró el 12 de diciembre de 2026:

```text
Website Address:      example.com
Last Analysis:        23 hours ago | Rescan
Detections Counts:    0/36
IP Address:           104.20.23.154
Domain Registration:  1995-08-14
```

Lectura: ningún motor de los 36 lo marca. La línea `Last Analysis` indica que el resultado es de hace casi un día; si necesitas datos actuales, pulsa «Rescan». Un `0/36` no es un certificado de seguridad: significa que esas listas no tienen el dominio en el momento del análisis.

## Requisitos y limitaciones

- Gratuito con uso web. No hemos verificado los límites exactos de la versión gratuita; la web no los detalla en la página principal.
- La API que se menciona en la web pertenece a APIVoid, una empresa relacionada, y es de pago.
- Los datos que envías se comparten con empresas de seguridad según sus condiciones de uso. No escanees enlaces con tokens o datos personales.
- Mide un momento concreto: un dominio nuevo o recién comprometido puede estar limpio en las listas.
- No analiza en profundidad el contenido de la página. Para eso sirven escáneres como SiteCheck.

## Errores frecuentes

- **El resultado es antiguo** → el informe guarda el último análisis. Pulsa «Rescan» para repetirlo.
- **No encuentra el dominio** → escribe solo el dominio, sin espacios, y sin `https://` si el formulario lo rechaza.
- **Todo aparece limpio pero el sitio es sospechoso** → las listas tardan en enterarse de sitios nuevos. Complementa con otra fuente y con el análisis del propio contenido.

## Alternativas

Sucuri SiteCheck revisa el contenido visible de la página y el estado de listas negras, lo que lo hace complementario. VirusTotal combina más motores y permite ver el historial de un dominio.
