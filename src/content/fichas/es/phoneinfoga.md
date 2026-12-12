---
titulo: "PhoneInfoga"
descripcion: "Analiza un número de teléfono: país, operador, tipo de línea y enlaces de búsqueda. Útil para comprobar tus propios números antes de confiar en ellos."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

PhoneInfoga es una herramienta de línea de comandos (también tiene contenedor Docker y un cliente web) que
recoge información pública sobre un número de teléfono internacional. Lo primero que hace es analizar el número
de forma local: separa el prefijo, el país y el formato. Después puede consultar servicios externos que
requieren clave, y generar enlaces de búsqueda en Google para que tú los revises.

Tiene sentido en una investigación legítima cuando necesitas saber si un número es válido, de qué país es o si
pertenece a una línea de voz sobre internet (VoIP) en lugar de a un móvil clásico. También sirve para documentar
qué datos públicos existen sobre un número **tuyo**, por ejemplo para ver si aparece en una lista de estafas.

Ojo con el riesgo: el mismo análisis que te ayuda a revisar tu propio número puede usarse para perfilar a una
persona ajena. Por eso aquí la herramienta se presenta solo para comprobar tus propios datos o casos autorizados.
El proyecto indica que no localiza a nadie en tiempo real ni da la ubicación exacta de un teléfono, y que sus
resultados no están verificados.

## Instalación

En macOS, con Homebrew:

```bash
brew install phoneinfoga
```

Con Docker, la imagen oficial:

```bash
docker pull sundowndev/phoneinfoga:latest
docker run --rm -it sundowndev/phoneinfoga version
```

En Linux y Windows, la forma más sencilla es descargar el binario desde la página de versiones del repositorio
oficial, descomprimirlo y ejecutarlo. Para que funcionen los escáneres que consultan servicios de pago o de registro,
hay que definir sus claves como variables de entorno o en un archivo `.env`.

## Ejemplo práctico

Supongamos que quieres comprobar un número de ficción, `+1 555 010 0123` (rango reservado para pruebas). Primero,
el análisis local:

```bash
phoneinfoga scan -n "+1 555 010 0123"
```

Salida real de la prueba (versión 2.11.0, Linux x86_64, binario verificado con su suma SHA-256; se recortó el
bloque de enlaces de búsqueda):

```text
Running scan for phone number +1 555 010 0123...
Results for local
Raw local: 5550100123
Local: (555) 010-0123
E164: +15550100123
International: 15550100123
2 scanner(s) succeeded
```

El resultado local no indica país ni operador porque ese número de ficción no tiene una asignación real. Con un
número real tuyo sí aparecería el país. Para datos de operador y tipo de línea, el escáner `numverify` necesita una
clave de APILayer, que se crea con cuenta. Los escáneres de búsqueda producen enlaces a Google (`site:` y
`intext:`) que tú abres a mano: la herramienta no muestra el contenido de esas páginas.

## Requisitos y limitaciones

- Hay que indicar el número con el prefijo de país (formato E.164 o internacional).
- El proyecto figura como **sin mantenimiento**: no se corregirán errores nuevos y el repositorio podría archivarse.
  La última versión publicada es la 2.11.0, de febrero de 2024.
- Muchos escáneres necesitan claves de servicios de terceros, que a menudo son de pago o exigen cuenta.
- Los resultados pueden ser antiguos o incorrectos. Verifica cualquier dato antes de usarlo.

## Errores frecuentes

- **«No devuelve operador ni país»**: falta el prefijo de país, o el número no existe en las bases locales. Repite
  el comando con `+` y el código de país.
- **Los escáneres no hacen nada**: sin claves de API, los escáneres que las necesitan se omiten. Es lo esperado.
- **macOS bloquea el binario descargado**: instálalo con Homebrew o revisa la configuración de seguridad del sistema
  antes de permitir su ejecución.

## Alternativas

Si solo necesitas saber si un número es móvil, fijo o VoIP, un validador web como Phone Validator resuelve esa duda
sin instalar nada. PhoneInfoga aporta más, pero exige más configuración y tiene un mantenimiento parado.
