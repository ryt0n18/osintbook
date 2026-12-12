---
titulo: "Phone Validator"
descripcion: "Comprueba si un número es móvil, fijo, VoIP o falso, y qué operador figura en su numeración. Solo revisa el número, no a quien lo usa."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Phone Validator es un servicio web que analiza un número de teléfono de más de 250 países y territorios. Indica el
tipo de línea (móvil, fijo, VoIP o número gratuito), el operador asignado a ese número y si el número parece falso o
inválido. Tiene además una consulta masiva para listas en CSV o Excel y una API de pago.

Sirve para limpiar listas de contactos, detectar números falsos antes de llamar o enviar un SMS, o entender qué
tipo de línea tienes delante. Un caso habitual es distinguir un fijo, que no recibe SMS, de un móvil.

Hay que tener claro lo que no hace. Según su propia ayuda, la consulta comprueba la información del número, no
demuestra quién lo controla ni quién es su titular. Tampoco ubica el teléfono: el país se deduce del prefijo y de
la numeración, no de dónde está el aparato. Por eso el riesgo para las personas es moderado: el dato es menor,
pero se puede usar para acercarse a alguien que no lo ha compartido. Úsalo con tus propios contactos o con listas
que tengas derecho a tratar.

## Instalación

No hay nada que instalar. Entra en la web, escribe el número con el signo `+` y el código de país y pulsa el botón
de comprobación. Para ver el resultado no hace falta cuenta, aunque el servicio ofrece una cuenta gratuita con
consultas de prueba para usar el panel.

## Ejemplo práctico

Imagina que tienes una lista de contactos de un evento y quieres saber qué números son móviles. Usa números de
ficción, como `+1 555 010 0123`, para probar el flujo:

1. Pega el número en la casilla principal de la página, con el código de país delante.
2. Lee el campo «tipo de línea»: móvil, fijo, VoIP o gratuito.
3. Lee el campo de operador y el de país de origen. Ten en cuenta que el país de origen sale del prefijo y no
   indica dónde está la persona.
4. Si el número aparece como falso o inválido, no lo utilices para contactar.

Para listas, la versión de lotes pide subir un CSV con una columna de números. Los resultados vuelven en otro CSV
con el mismo orden de filas. El servicio pide rellenar un formulario en su web, así que aquí solo se muestran los pasos,
sin salida.

## Requisitos y limitaciones

- Solo analiza el número: no confirma titularidad ni identidad.
- La web indica que el servicio es de uso empresarial y que la consulta se rige por sus términos.
- Las consultas masivas y la API son de pago; la consulta libre tiene límites.
- Los prefijos VoIP de aplicaciones (como las líneas de voz por internet) suelen aparecer como VoIP, pero algunas
  líneas de aplicaciones aparecen como móviles.

## Errores frecuentes

- **El número sale como «inválido» aunque sea real**: falta el código de país o hay un dígito de más. Escríbelo en
  formato internacional.
- **Un número VoIP aparece como móvil**: pasa con algunos servicios que usan redes móviles. El resultado no es
  definitivo.
- **El operador no coincide con el que tiene el usuario**: el número puede haber cambiado de operador (portabilidad).
  La herramienta no sabe quién lo usa ahora.

## Alternativas

Para saber si un número es falso o qué tipo de línea es, PhoneInfoga aporta análisis más técnicos, aunque necesita
más configuración. Si lo que buscas es verificar que una persona controla un número, eso requiere un proceso con su
consentimiento, como un código por SMS enviado por tu propio servicio; un validador no lo demuestra.
