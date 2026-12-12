---
titulo: "MIT PGP Public Key Server"
descripcion: "Directorio público de claves PGP, las que sirven para cifrar y firmar correos. Permite comprobar una clave antes de escribir a alguien de forma cifrada."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

El servidor de claves del MIT guarda claves públicas PGP. Son las que se usan para cifrar correos y para comprobar
firmas. Cualquiera puede buscar una clave publicada y descargarla. Tu clave privada nunca sale de tu equipo, y el
servidor no la tiene.

Sirve para:

- Buscar la clave pública de una persona u organización antes de escribirle de forma cifrada.
- Comprobar si tu propia clave está publicada y cuál es su huella (la forma corta de verificarla).
- Ver las firmas de una clave en su vista detallada, para valorar hasta dónde se puede confiar en ella.

## Instalación

Para buscar basta el navegador. Para usar las claves que descargues necesitas un programa PGP, como GnuPG. Su
instalación depende de tu sistema y no forma parte de esta ficha.

## Ejemplo práctico

Un compañero de proyecto te pide que le escribas cifrado, y te da su correo, `ana@example.com`, que es ficticio en
este ejemplo:

1. Abre la búsqueda de claves y escribe `ana@example.com` en el campo de texto.
2. Deja la opción de índice normal (no la detallada) y pulsa buscar.
3. Si aparecen claves, compara la huella de la lista con la que la persona te dé por otro canal, en persona o por
   teléfono.
4. Si no aparece ninguna, pide la clave o la huella directamente. Una clave encontrada en el servidor no garantiza que
   sea de esa persona.

Aquí no se muestra una salida real: estos son los pasos.

## Requisitos y limitaciones

- Solo aparece lo que alguien ha subido. Mucha gente no publica su clave.
- El servidor no verifica que una clave sea de quien aparece en ella. Comprueba la huella por un canal aparte.
- Una búsqueda demasiado genérica devuelve demasiados resultados y el servidor te pedirá que la precises.
- Quitar una clave del servidor depende de sus normas. Consulta su página de ayuda.

## Errores frecuentes

- **El servidor no responde o muestra un error 503** → es un fallo temporal del servicio. Prueba más tarde.
- **Demasiados resultados** → usa el correo completo o el identificador de la clave, que empieza por `0x`.
- **La clave no es la que esperabas** → compara la huella completa, no solo los primeros caracteres.

## Alternativas

Muchas personas publican su clave en su web o en su perfil profesional. Otros servidores de claves cumplen la misma
función, cada uno con sus normas. La comprobación más sólida es la de la huella en persona o por un canal de confianza.
