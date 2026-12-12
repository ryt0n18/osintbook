---
titulo: "BIN Base"
descripcion: "Base de datos comercial de BIN de tarjetas bancarias, usada por pasarelas de pago y equipos antifraude. Qué contiene y sus límites."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Un BIN (número de identificación del emisor) son las primeras cifras de una tarjeta de pago. Identifican al banco o
entidad que la emitió, el tipo de tarjeta (débito, crédito o prepago), el país y algunos atributos del producto. BIN Base
es una base de datos comercial con millones de registros de estos rangos, que se vende a empresas.

Su público es el de pagos: pasarelas, proveedores de pago y equipos de riesgo que deciden cómo tratar un cargo. No es una
herramienta de investigación. En OSINT tiene un uso marginal, y no permite investigar personas ni organizaciones.

Su riesgo es alto. Conocer el emisor de una tarjeta es útil para el fraude, por eso las plataformas de pago limitan
este tipo de consultas. Esta ficha solo describe la herramienta para que se entienda qué hace.

## Instalación

No hay nada que instalar. La web presenta el producto y sus planes; los datos se entregan como archivos o a través de
una API de pago. Esta ficha no enlaza a ningún archivo de datos. No se descargó ninguno para probarla.

## Ejemplo práctico

Como ejemplo de uso legítimo, un comercio que quiere comprobar que los cargos de su tienda corresponden al tipo de
tarjeta que espera. Para no usar ningún número real, el caso usa la tarjeta de prueba publicada por Visa, `4111 1111 1111 1111`,
cuyo BIN son las seis primeras cifras (`411111`):

1. Consulta el BIN en la base o en la respuesta de tu pasarela de pago.
2. Compara el país y el tipo de tarjeta con lo que espera tu flujo de cobro.
3. Si no coinciden, aplica la regla antifraude de tu propia plataforma, no la de un tercero.

Aquí no se muestra una salida: el número usado es de prueba y no corresponde a ninguna cuenta real.

## Requisitos y limitaciones

- Es un producto comercial. La propia web no muestra precios y remite a la licencia de cada proveedor.
- Ofrece una muestra gratuita en formato CSV, que esta ficha no enlaza.
- Sus datos son de rangos de emisores, no de personas. No sirven para identificar a un titular.
- Sus cifras de rendimiento proceden del propio proveedor y no están verificadas por un tercero.
- Usar sus datos para consultar tarjetas ajenas es un uso fraudulento, y no se contempla en esta ficha.

## Errores frecuentes

- **Un BIN no aparece** → puede ser un rango nuevo o poco frecuente. Revisa la documentación de tu pasarela.
- **Resultados distintos entre proveedores** → cada uno tiene su propia base y su fecha de actualización.
- **Tratar el emisor como prueba de algo** → el BIN solo indica el emisor del rango, no quién usa la tarjeta.

## Alternativas

Para comprobar datos de empresas, como la entidad que hay detrás de un emisor, OpenCorporates ofrece registros mercantiles
abiertos. Para la verificación de pagos, la fuente es siempre la documentación de tu propia pasarela.
