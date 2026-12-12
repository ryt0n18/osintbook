---
titulo: "DuckDuckGo"
descripcion: "Buscador que no te rastrea, con sintaxis avanzada (site, filetype, intitle) y atajos «bang» para buscar directamente en otras webs."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

DuckDuckGo es un buscador generalista centrado en no guardar tu historial de búsquedas. Sus resultados vienen de
varias fuentes, no solo de un índice propio, según explica en su ayuda.

En OSINT se usa como segundo buscador: sirve para contrastar lo que ves en Google y para buscar sin que tu
historial condicione los resultados. Tiene dos herramientas útiles:

- **Sintaxis avanzada**: órdenes dentro de la búsqueda para acotarla.
- **Bangs**: atajos que empiezan por `!` y mandan tu búsqueda a otra web.

## Instalación

No hay nada que instalar. Entra en [duckduckgo.com](https://duckduckgo.com). También tiene aplicaciones y
extensiones, pero no hacen falta para buscar.

## Ejemplo práctico

La ayuda oficial documenta esta sintaxis:

```text
"informe anual" filetype:pdf site:example.com
intitle:contacto inurl:equipo -site:example.org
```

- `site:` limita a un dominio y `-site:` lo excluye.
- `filetype:` acepta pdf, doc(x), xls(x), ppt(x) y html.
- `intitle:` y `inurl:` buscan en el título y en la dirección.
- `-` y `+` restan o suman peso a una palabra.
- `\` delante de la búsqueda abre directamente el primer resultado.
- `!w` seguido de un tema busca en Wikipedia; hay miles de bangs en [duckduckgo.com/bangs](https://duckduckgo.com/bangs).

No pegamos salida: la versión web de DuckDuckGo devolvió una página de comprobación a una consulta automática, y
no la saltamos.

## Requisitos y limitaciones

- La propia DuckDuckGo avisa de que parte de su sintaxis avanzada no funciona al cien por cien.
- Con un bang, la búsqueda ocurre en la otra web y se rige por su política de datos.
- Las consultas automáticas desde programas reciben una página de comprobación.

## Errores frecuentes

- **Sin resultados con un operador** → cuando una consulta avanzada no da nada, DuckDuckGo muestra resultados
  relacionados; quita operadores de uno en uno.
- **Necesitas resultados recientes** → su ayuda explica cómo ordenar los resultados por fecha.
- **Resultados distintos al cambiar de región** → ajusta la región en la configuración.

## Alternativas

Para operadores más completos prueba [Brave Search](/es/herramientas/brave-search/); para contrastar con otro
índice, [Mojeek](/es/herramientas/mojeek/); para buscar con privacidad con otros resultados,
[Startpage](/es/herramientas/startpage/).
