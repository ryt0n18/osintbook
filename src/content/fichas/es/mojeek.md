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

La documentación oficial describe estos operadores:

```text
intitle:informe site:example.com
inurl:contacto since:year
allintitle:memoria anual
```

- `intitle:`, `intext:`, `inurl:` e `inanchor:` buscan en el título, el cuerpo, la URL y el texto de los enlaces
  que apuntan a la página.
- `allintitle:` y similares usan toda la consulta en ese campo.
- `since:` y `before:` aceptan `YYYYMMDD`, `day`, `month` o `year` y filtran por última modificación.
- `site:` limita a un sitio.

No mostramos salida: Mojeek respondió 403 («su red parece enviar consultas automáticas») a una consulta de
prueba hecha con un programa.

## Requisitos y limitaciones

- Su índice es menor que el de los grandes: en búsquedas muy específicas encontrarás menos.
- Bloquea las consultas automatizadas. Para programas ofrece una API de pago.
- Alguna operación que sí existe en Google (como `filetype:`) no figura en su lista de operadores.

## Errores frecuentes

- **Error 403 con una herramienta de línea de comandos** → el buscador bloquea scraping; usa el navegador o su API.
- **Pocos resultados con `site:`** → prueba sin operadores o con el dominio sin `www`.
- **Resultados antiguos** → añade `since:year` o `since:month`.

## Alternativas

[Brave Search](/es/herramientas/brave-search/) tiene otro índice propio y más operadores.
[DuckDuckGo](/es/herramientas/duckduckgo/) mezcla fuentes. [Startpage](/es/herramientas/startpage/) se centra en
privacidad.
