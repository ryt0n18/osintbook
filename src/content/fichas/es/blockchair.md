---
titulo: "Blockchair"
descripcion: "Explorador de blockchain para Bitcoin y otras cadenas, con buscador de direcciones y transacciones y una API que se puede probar sin clave."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Blockchair es un **explorador de blockchain** que cubre Bitcoin y otras cadenas. Escribes una dirección, un identificador de transacción o un bloque y te enseña lo que consta en la cadena: saldo, movimientos y estado. Además ofrece una API (documentada en `blockchair.com/api/docs`) para consultar los mismos datos desde un programa.

En una investigación sirve para comprobar pagos, seguir fondos de una dirección a otra y hacerse una idea del estado de una cadena (bloques, transacciones, comisiones). Es una alternativa a Etherscan cuando la cadena no es Ethereum.

## Instalación

No hay nada que instalar. Se usa desde [blockchair.com](https://blockchair.com/) o con su API. La API puede probarse sin clave con límites de uso; para un uso mayor su documentación indica cómo pedir una.

## Ejemplo práctico

Caso: comprobar el estado actual de la cadena de Bitcoin y, desde ahí, seguir una transacción.

1. Pide las estadísticas de Bitcoin a la API:

```bash
curl -s https://api.blockchair.com/bitcoin/stats
```

2. La respuesta es un JSON dentro de `data`. Algunos de sus campos (los valores cambian con cada bloque):

```json
{"blocks": 979817, "transactions": 1495159356, "blocks_24h": 131, "transactions_24h": 523628, "best_block_height": 979816}
```

3. Para seguir fondos, abre la web, pega una dirección de Bitcoin pública (por ejemplo, la de un comercio que publica su donación) y revisa sus transacciones.
4. Abre una transacción y mira de qué direcciones vienen los fondos y a cuáles van.
5. Apunta direcciones, identificadores y fechas para documentar el recorrido.

## Requisitos y limitaciones

- La API sin clave tiene límites: si abusas, el servicio bloquea tu IP durante un tiempo y devuelve un error con el código 430.
- Para volúmenes grandes necesitas una clave de API, que se pide a Blockchair.
- Solo ves lo que hay en la cadena: direcciones y movimientos, no quién hay detrás.
- Una dirección no equivale a una persona: no atribuyas una cartera a alguien sin una fuente sólida.
- La web puede rechazar accesos automáticos (devuelve un 401 a los scripts).

## Errores frecuentes

- **Código 430 en la respuesta de la API** → tu IP está bloqueada temporalmente por exceso de peticiones. Espera, reduce el ritmo o pide una clave.
- **La web responde 401 desde un script** → usa la API en vez de descargar las páginas.
- **No aparece una dirección** → comprueba que has elegido la cadena correcta; una dirección de Bitcoin no vale en Ethereum.

## Alternativas

Etherscan es el explorador de referencia para Ethereum, con más detalle sobre contratos y tokens. Arkham Intelligence añade etiquetas de entidades sobre las direcciones. Blockchair destaca por cubrir muchas cadenas con una interfaz y una API unificadas.
