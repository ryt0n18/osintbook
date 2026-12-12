---
titulo: "Brave Search"
descripcion: "Buscador web con índice propio y operadores de búsqueda claros, más Goggles para reordenar resultados. Gratis y sin cuenta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Brave Search es el buscador de Brave. Según la propia empresa, sus resultados salen de un índice propio y no de
Google ni de Bing. Está pensado para que no te rastreen y funciona en cualquier navegador.

Para OSINT te interesan dos cosas:

- Un conjunto de **operadores** (órdenes especiales que escribes dentro de la búsqueda) para acotar resultados.
- Los **Goggles**, reglas que reordenan o filtran los resultados: por ejemplo, subir los de una lista de webs de
  confianza o quitar las que no te interesan.

## Instalación

No se instala. Entra en [search.brave.com](https://search.brave.com). No necesitas cuenta ni el navegador Brave.

## Ejemplo práctico

Los operadores que documenta Brave se pueden combinar. Estas consultas usan solo dominios reservados:

```text
"informe anual" site:example.com filetype:pdf
```

Busca PDF con la frase exacta, solo dentro de `example.com`.

```text
intitle:contacto inpage:"ejemplo" loc:es lang:es
```

Páginas españolas, en español, con «contacto» en el título y «ejemplo» en el título o el cuerpo.

Otros operadores: `ext:`, `inbody:`, `-` para excluir, `+` para obligar una palabra y los lógicos `AND`, `OR` y
`NOT`. No pegamos una salida: Brave nos devolvió el error 429 (demasiadas peticiones) a una consulta automática, así
que no hicimos pruebas reales.

## Requisitos y limitaciones

- Es un buscador general: para temas muy específicos, contrasta con otro buscador.
- No pudimos medir su cobertura en esta ficha; no des por hecho que lo encuentra todo.
- Brave ofrece también una API de pago para programas; consulta sus precios en la web antes de contar con ella.

## Errores frecuentes

- **Un operador no hace nada** → no pongas espacio tras los dos puntos (`site:example.com`, no `site: example.com`).
- **El idioma no coincide** → usa `lang:` con el código de dos letras (`lang:es`) y `loc:` para el país.
- **Error 429 desde un programa** → estás haciendo demasiadas peticiones; usa la API oficial en lugar de la web.

## Alternativas

[DuckDuckGo](/es/herramientas/duckduckgo/) tiene una sintaxis más reducida. [Mojeek](/es/herramientas/mojeek/)
tiene otro índice independiente, por lo que es útil para contrastar. [Startpage](/es/herramientas/startpage/)
prioriza la privacidad de quien busca.
