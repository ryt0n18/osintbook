---
titulo: "WalletExplorer"
descripcion: "Explorador de Bitcoin que agrupa direcciones en carteras y nombra algunos servicios. API pública sin clave. La web no indica la fecha de sus nombres."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

WalletExplorer es un **explorador de la cadena de bloques de Bitcoin** con dos extras sobre uno normal:

- **Agrupa direcciones en carteras**: muestra un identificador común para las direcciones que, según su criterio, pertenecen a la misma cartera.
- **Pone nombre a algunas carteras** de servicios conocidos. Sus categorías son casas de cambio, mineras, servicios, casinos y entradas antiguas.

Sirve para:

- Ver, a partir de una dirección, las demás que probablemente son de la misma cartera.
- Saber si el dinero pasó por un servicio con nombre, como una casa de cambio.
- Consultar sus datos por API desde tus propios programas.

Es un servicio gratuito. Su web indica que su autor trabaja ahora en Chainalysis.

## Instalación

No hay nada que instalar: entra en [walletexplorer.com](https://www.walletexplorer.com/) y escribe lo que buscas en la portada. La API es pública, no pide clave y su documentación está en la propia web.

## Ejemplo práctico

Caso: tienes una dirección de Bitcoin sospechosa que aparece en un correo de extorsión y quieres saber a qué cartera pertenece. Usamos la dirección del bloque génesis (`1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa`) solo como ejemplo técnico.

1. Pega la dirección en el buscador de la portada y mira a qué cartera pertenece y qué transacciones tiene.
2. Consulta la API para saber a qué cartera pertenece:

```bash
curl -s "https://www.walletexplorer.com/api/1/address-lookup?address=1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
```

Salida de la prueba (12/12/2026):

```text
{"found":true,"wallet_id":"9155adea5d855091","updated_to_block":979720}
```

3. Pide las transacciones de la dirección con el método `address`, que acepta `from` y `count`:

```bash
curl -s "https://www.walletexplorer.com/api/1/address?address=1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa&from=0&count=1"
```

   La respuesta incluye `txs_count` (67858 transacciones en la prueba) y, por cada transacción, `txid`, cantidades enviada y recibida, altura de bloque, hora y saldo.

4. Con el `wallet_id` puedes listar las direcciones de la cartera con el método `wallet-addresses` y sus movimientos con `wallet`. Todos los parámetros son obligatorios, y `from` avanza de 100 en 100.

## Requisitos y limitaciones

- **Solo Bitcoin.**
- La web no indica cuándo se compilaron sus nombres de servicios. Trátalos como una pista, no como una certeza, y recuerda que una cartera sin nombre no demuestra que no sea de un servicio.
- El agrupamiento es una estimación: puede unir carteras distintas o separar otras que son la misma.
- La API no tiene límites de uso por ahora, pero la web avisa de que podrían aplicarse.
- Un identificador de cartera solo tiene sentido dentro de este sitio.

## Errores frecuentes

- **`{"found":false}`** → la dirección o el identificador no figuran en su base de datos.
- **Error al pedir transacciones** → `count` va de 0 a 1000 y `from` tiene que ser 0 o un múltiplo de 100.
- **Respuesta HTTP 429** → se han hecho demasiadas peticiones seguidas. Espera un momento y añade pausas entre peticiones.

## Alternativas

WalletExplorer sirve para agrupar direcciones de Bitcoin, y su API es gratuita. Para ver las conexiones de una dirección como grafo, Orbit dibuja la red entre carteras. Si lo que investigas está en otra cadena, Blockscan cubre varias.
