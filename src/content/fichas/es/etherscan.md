---
titulo: "Etherscan"
descripcion: "Explorador de bloques de Ethereum: consulta transacciones, direcciones, tokens y contratos públicos, con una API para automatizar las consultas."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Etherscan es un **explorador de bloques** de Ethereum: una web que te deja consultar todo lo que se ha registrado en esa cadena, que es pública. Para cada **dirección** (el identificador de una cartera o un contrato) puedes ver su saldo, sus tokens y la lista de transacciones en las que ha participado. Para cada **transacción** ves su estado, el bloque, la fecha, quién envía, quién recibe y la comisión.

En una investigación sirve para:

- Comprobar si un pago llegó y cuándo.
- Seguir el rastro de fondos de una dirección a otra.
- Ver el código de un contrato inteligente, cuando su autor lo ha publicado.
- Ver las etiquetas que Etherscan pone a direcciones conocidas (por ejemplo, exchanges o contratos famosos).

Tiene también una API para consultar estos datos desde un programa. Hay otros exploradores del mismo grupo para otras cadenas.

## Instalación

No hay nada que instalar. La web se usa sin cuenta; con una cuenta gratuita puedes guardar direcciones, ponerles notas y crear claves de API. La documentación de la API está en [docs.etherscan.io](https://docs.etherscan.io/introduction).

## Ejemplo práctico

Caso: ver qué hay en una dirección pública y seguir una transacción. Usamos la dirección de «quemado» de Ethereum (`0x000000000000000000000000000000000000dEaD`), que es pública y no pertenece a nadie.

1. En [etherscan.io](https://etherscan.io/) pega la dirección en el buscador.
2. En la página de la dirección, mira el saldo y las pestañas de transacciones y de transferencias de tokens.
3. Haz clic en el identificador de una transacción (el *hash*): verás el estado, el bloque, de quién viene, a quién va y cuánto costó.
4. Pulsa sobre la dirección de origen o destino para seguir los fondos al siguiente paso.
5. Apunta cada dirección, hash y fecha para documentar el recorrido.

Para automatizarlo, la API se llama con tu clave. Una petición sin clave devuelve este error:

```json
{"status":"0","message":"NOTOK","result":"Missing/Invalid API Key"}
```

(La API v2 usa `https://api.etherscan.io/v2/api` con el parámetro `chainid`.) Crea una clave gratuita siguiendo la documentación y añádela en la llamada.

## Requisitos y limitaciones

- Solo ves lo que está en la cadena: direcciones y movimientos, no quién hay detrás.
- Una etiqueta indica lo que Etherscan sabe de esa dirección; muchas no tienen ninguna.
- La API gratuita limita el número de llamadas. Consulta los límites en su documentación.
- Solo cubre Ethereum y las cadenas que Etherscan lista; para otras cadenas hace falta otro explorador.
- Una dirección no equivale a una persona: no atribuyas una cartera a alguien sin una fuente sólida.

## Errores frecuentes

- **`Missing/Invalid API Key`** → falta la clave de API o es incorrecta. Genérala en tu cuenta.
- **No aparece una transacción reciente** → puede estar pendiente. Espera a que se confirme.
- **Pegas una dirección y no encuentra nada** → comprueba que es una dirección de Ethereum (empieza por `0x` y tiene 42 caracteres) y no de otra cadena.

## Alternativas

Blockchair es un explorador que cubre muchas cadenas, incluido Bitcoin, con una API que se puede probar sin clave. Arkham Intelligence se centra en asociar direcciones a entidades conocidas. Etherscan es el punto de partida habitual para Ethereum por la cantidad de datos y de guías que tiene.
