---
titulo: "HLR Lookup"
descripcion: "Servicio que consulta el registro HLR de un móvil: si está activo, en qué operadora y si se ha portado. No da el nombre del titular. Pago por consulta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

HLR Lookup es un servicio web y de API que consulta el registro HLR (*Home Location Register*) de la operadora de un
número móvil. Devuelve si el número es válido y está activo, en qué red está, si se ha portado a otra operadora y si
el abonado está en *roaming*. No llama ni envía mensajes al número, y **no dice quién es su titular**.

En una investigación sirve para validar que un número existe y está activo antes de usarlo como dato de contacto o
como parte de un caso. En el lado defensivo, sirve para limpiar una base de datos de clientes: detectar números
inactivos o mal formados antes de enviar avisos.

El riesgo es medio-alto. Aunque no revela el nombre, confirma la actividad de una línea ajena, que es un dato
personal. Úsalo sobre números de tu propia organización o sobre listas que tengas base legal para tratar.

## Instalación

No hay programa que instalar. El servicio se usa desde su panel web o por API, y el proveedor ofrece SDK oficiales
(por ejemplo, para PHP). Para empezar, el proveedor da 100 consultas de prueba al registrarse; esa decisión es tuya.

## Ejemplo práctico

Caso: tu empresa tiene una lista de clientes con teléfonos móviles y quiere quitar los que ya no existen. Los números del
ejemplo son ficticios: `+44 7700 900123` pertenece a un rango de ficción.

1. Exporta de tu CRM solo la columna de teléfonos, en formato internacional (con `+` y el código de país).
2. Envía la lista por la API o súbela al panel para la consulta HLR.
3. Revisa la respuesta de cada número: si está activo, a qué red pertenece y si se ha portado.
4. Marca los inactivos para revisarlos a mano. No llames a esos números para comprobarlo.
5. Guarda el resultado en tu CRM y borra los datos que ya no necesites.

No hay salida de ejemplo: no se ha consultado el servicio con ningún número.

## Requisitos y limitaciones

- Es de pago por consulta, con un modelo de prepago. Los precios se publican por volumen, en euros, y el proveedor ofrece 100 consultas de prueba.
- No identifica a la persona que usa el número.
- Los resultados dependen de los datos que devuelve cada operadora. Si un dato es importante para tu decisión, contrástalo con otra fuente.
- Los datos de terceros se tratan conforme al RGPD o a la normativa que aplique en tu país.

## Errores frecuentes

- **Número rechazado**: escríbelo completo, con el prefijo internacional (`+` y código de país), sin letras ni separadores extraños.
- **La consulta no se ejecuta**: revisa el saldo en el panel. Sin crédito, el servicio no responde.
- **Resultado vacío para un número que sabes que existe**: puede deberse a la operadora o a un número fijo. No lo des por inválido sin comprobarlo.

## Alternativas

Si solo necesitas comprobar el formato y el país de un número, las bibliotecas de validación de teléfonos bastan y no
tienen coste. Para el estado de la línea, HLR Lookup es más directo. Hiya sirve para identificar llamadas entrantes, no
para validar una lista. Si lo que quieres es saber a qué perfiles de WhatsApp corresponde un número, WhatsApp-OSINT
hace esa consulta.
