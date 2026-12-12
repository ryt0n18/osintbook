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

Caso: vas a revisar qué documentos de `example.com` están indexados y quieres abrir una web concreta rápido.

1. Entra en [duckduckgo.com](https://duckduckgo.com).
2. Busca `site:example.com filetype:pdf` (`filetype:` acepta pdf, doc(x), xls(x), ppt(x) y html).
3. Excluye otro dominio con `-site:`: `"informe anual" -site:example.org`.
4. Busca en título y en URL: `intitle:contacto inurl:equipo site:example.com`.
5. Para ir directo al primer resultado, empieza la búsqueda con `\`: `\example.com`.
6. Para buscar en otra web, usa un bang, por ejemplo `!w osint` para Wikipedia (lista en
   [duckduckgo.com/bangs](https://duckduckgo.com/bangs)).

DuckDuckGo avisa de que parte de su sintaxis no funciona al cien por cien, así que si una consulta no da nada,
quita operadores de uno en uno.

DuckDuckGo muestra una comprobación a las consultas automáticas, así que aquí no se muestra una salida; estos son
los pasos.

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

Para operadores más completos prueba Brave Search; para contrastar con otro
índice, Mojeek; para buscar con privacidad con otros resultados,
Startpage.
