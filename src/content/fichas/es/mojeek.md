---
titulo: "Mojeek"
descripcion: "Buscador británico con índice propio y sin rastreo. Operadores para buscar en título, URL o texto y por fecha. Gratis en la web."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Mojeek es un buscador del Reino Unido con rastreador e índice propios: no reutiliza los resultados de Google ni de
Bing. En su web dice que ya supera los 9 000 millones de páginas indexadas (2025) y que no rastrea a quien busca.

Para OSINT vale por dos motivos: da **otros resultados** que contrastar con los buscadores grandes y tiene
operadores útiles, incluidos filtros por fecha.

## Instalación

No se instala: entra en [mojeek.com](https://www.mojeek.com). No necesitas cuenta.

## Ejemplo práctico

Caso: contrastas lo que Google muestra de `example.com` con otro índice y buscas lo reciente.

1. Entra en [mojeek.com](https://www.mojeek.com).
2. Busca `site:example.com` para ver qué páginas del dominio tiene indexadas.
3. Añade `since:year` para quedarte con lo modificado en el último año: `site:example.com since:year`.
4. Busca en el título: `intitle:informe site:example.com`.
5. Busca páginas que enlazan con ese texto: `inanchor:ejemplo`.
6. Compara con el resultado de otro buscador y anota lo que solo aparece en uno.

`since:` y `before:` aceptan `YYYYMMDD`, `day`, `month` o `year`; `allintitle:` y similares aplican toda la consulta
a ese campo.

Mojeek bloquea las consultas automáticas, así que aquí no se muestra una salida; estos son los pasos.

## Requisitos y limitaciones

- Su índice es menor que el de los grandes: en búsquedas muy específicas encontrarás menos.
- Bloquea las consultas automatizadas. Para programas ofrece una API de pago.
- Alguna operación que sí existe en Google (como `filetype:`) no figura en su lista de operadores.

## Errores frecuentes

- **Error 403 con una herramienta de línea de comandos** → el buscador bloquea scraping; usa el navegador o su API.
- **Pocos resultados con `site:`** → prueba sin operadores o con el dominio sin `www`.
- **Resultados antiguos** → añade `since:year` o `since:month`.

## Alternativas

Brave Search tiene otro índice propio y más operadores.
DuckDuckGo mezcla fuentes. Startpage se centra en
privacidad.
