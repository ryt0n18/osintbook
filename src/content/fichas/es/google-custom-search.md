---
titulo: "Google Programmable Search Engine"
descripcion: "Crea tu propio buscador que consulta solo las webs que elijas, con el motor de Google. Útil para investigar fuentes concretas."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Programmable Search Engine (antes Custom Search Engine) te deja montar un buscador propio que usa Google pero solo
mira las webs que tú le indiques. Se gestiona en [programmablesearchengine.google.com](https://programmablesearchengine.google.com),
la dirección a la que redirige la antigua `cse.google.com`.

En OSINT se usa para crear un buscador por tema: por ejemplo, uno que solo consulte registros oficiales, medios
de un país o repositorios de documentos. Así buscas una vez en veinte webs a la vez.

## Instalación

No se instala. Necesitas una cuenta de Google. Entras en el panel, pulsas **Añadir**, escribes las webs que quieres
incluir y obtienes una página de buscador y un código para incrustarlo en una web.

## Ejemplo práctico

1. Crea un buscador nuevo y añade como sitios `example.com` y `example.org`.
2. Dale un nombre y créalo.
3. Abre su página pública y busca un término: solo salen resultados de esos dos dominios.

No hay salida real: crearlo exige una cuenta y no abrimos cuentas para las pruebas.

## Requisitos y limitaciones

- Es gratis con anuncios; se puede pagar para quitarlos.
- **Atención al calendario**: la API de Custom Search JSON, la que usan los programas, está cerrada a clientes
  nuevos y los actuales tienen hasta el **1 de enero de 2027** para migrar. Su plan gratuito era de 100 consultas
  al día. Google lo recoge en su documentación.
- Según fuentes de terceros, desde enero de 2026 los buscadores nuevos solo permiten una lista de sitios (hasta
  50 dominios), no toda la web. Compruébalo en la documentación antes de depender de ello.
- Los resultados no son idénticos a los de google.com.

## Errores frecuentes

- **No aparece «buscar en toda la web»** → los buscadores nuevos ya no la ofrecen; usa lista de sitios.
- **La API devuelve 403 en una cuenta nueva** → la API está cerrada a nuevos clientes.
- **Faltan resultados de un sitio** → la web puede no estar bien indexada por Google; prueba con `site:` en Google.

## Alternativas

Si te basta con buscar a mano en varias webs, un buscador general con operador `site:` como
[Brave Search](/es/herramientas/brave-search/) hace lo mismo sin cuenta. Para literatura académica, mira
[BASE](/es/herramientas/base/).
