---
titulo: "Google News"
descripcion: "Agregador de noticias de Google con búsqueda por tema, fecha y medio. Útil para ver cómo cubre la prensa un hecho y cuándo salió."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Google News reúne noticias de miles de medios y las ordena por tema. La dirección de la antigua «búsqueda
avanzada de noticias» (`news.google.com/news/advanced_news_search`) ya no abre una página propia: redirige a la
portada. La búsqueda avanzada sigue accesible desde el pie de [news.google.com](https://news.google.com).

Te sirve para:

- Ver **quién publicó primero** y cómo evolucionó una noticia.
- Acotar por medio o por fecha.
- Comparar la cobertura de varios medios de un mismo hecho.

## Instalación

No se instala. Entra en [news.google.com](https://news.google.com); no necesitas cuenta.

## Ejemplo práctico

Caso: quieres saber cuándo salió por primera vez una noticia sobre `example.com` y cómo la contaron los medios.

1. Entra en [news.google.com](https://news.google.com) (no hace falta cuenta).
2. Busca `"example.com" when:7d` para limitar a la última semana. No dejes espacio tras los dos puntos.
3. Afina por medio con `site:`: `"example.com" site:example.org`.
4. Abre cada noticia y anota la fecha y el medio original; el enlace de Google no es la fuente.
5. Ordena tus notas por fecha: la más antigua te dice quién publicó primero.
6. Si necesitas repetirlo a menudo, el canal RSS de búsqueda devuelve las mismas noticias en XML. Google no lo
   documenta y puede dejar de funcionar:

```bash
curl -sL "https://news.google.com/rss/search?q=example.com+when:7d&hl=es&gl=ES&ceid=ES:es"
```

Ese comando respondió 200 y devolvió una lista de resultados con título, enlace y fecha.

## Requisitos y limitaciones

- Los resultados dependen de tu región e idioma, y de lo que Google decida mostrar.
- No todos los medios están: comprueba que el que buscas aparece.
- Los artículos de pago siguen detrás de su muro.
- No es un archivo: las noticias antiguas salen mal ordenadas. Para el pasado, usa un archivo web.

## Errores frecuentes

- **El operador `when:` no hace nada** → comprueba que escribes `when:7d` sin espacios.
- **Todo sale del mismo país** → cambia la región en **Ajustes** o en la URL (`gl`, `ceid`).
- **El enlace del resultado es de Google y no del medio** → abre la noticia y mira la URL final antes de citar.

## Alternativas

Si quieres que te avisen en vez de consultar, usa Google Alerts. Para ver una
noticia que se borró, la Wayback Machine.
