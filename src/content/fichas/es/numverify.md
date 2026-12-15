---
titulo: "Numverify"
descripcion: "API web que valida números de teléfono de 232 países: formato, país, operador y tipo de línea. Plan gratuito limitado y cuenta obligatoria."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

Numverify es una API web de APILayer que valida números de teléfono y devuelve información asociada: si el formato
es correcto, el país, el operador y el tipo de línea. Cubre 232 países según su web. Se usa mediante peticiones
HTTP y devuelve respuestas en JSON.

En una investigación sirve para comprobar si un número tiene un formato válido y de qué país y operador procede,
por ejemplo para depurar una lista de contactos. Trabaja con datos personales: su uso debe tener una finalidad
legítima y limitarse a números que tengas derecho a tratar.

## Instalación

No hay nada que instalar. Hace falta una cuenta en APILayer y una clave de acceso (`access_key`), que se obtiene
desde la web del servicio. Crear la cuenta y generar la clave debe hacerlo la persona usuaria con sus propios
datos.

La documentación oficial describe los endpoints y los parámetros en
[docs.apilayer.com](https://docs.apilayer.com/numverify/docs/api-documentation).

## Ejemplo práctico

Con una clave propia, la documentación indica el endpoint `/validate` con los parámetros `access_key` y `number`.
Para probarlo usa un número ficticio del rango reservado, como `+1 555 0100`, y no un número real de una persona.
Revisa los campos de la respuesta JSON que te interesen: validez, país, operador y tipo de línea.

## Requisitos y limitaciones

- Una cuenta y una clave de acceso de APILayer.
- Plan gratuito de 1.000 consultas al mes según la web oficial; los planes de pago empiezan en 19,99 dólares al mes.
- Los datos son los que ofrecen las bases de numeración del proveedor y pueden no coincidir con el operador real.
- No indica quién es la persona titular de la línea.

## Errores frecuentes

- **Clave no válida.** Copia la clave completa desde el panel del servicio, sin espacios ni saltos de línea.
- **Resultado inesperado en un número nacional.** Incluye el código de país en el parámetro correspondiente.
- **Límite de consultas agotado.** El plan gratuito tiene un tope mensual; espera al siguiente periodo o cambia de plan.

## Alternativas

PhoneInfoga es una herramienta de código abierto que se ejecuta en local para investigar números de teléfono con
fuentes públicas. Es la opción si no quieres depender de una API de pago.
