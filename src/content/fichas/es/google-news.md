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

En el cuadro de búsqueda funcionan estos operadores, que recogen guías de terceros y la ayuda general de Google:

```text
"example.com" when:7d
intitle:ejemplo site:example.org
```

- `when:7d` limita a los últimos 7 días (`1h`, `1d`… según la guía de terceros que consultamos).
- `site:` limita a un medio.
- No dejes espacio tras los dos puntos.

Probamos el canal RSS **no oficial** de búsqueda, que devuelve las mismas noticias en XML:

```bash
curl -sL "https://news.google.com/rss/search?q=example.com+when:7d&hl=es&gl=ES&ceid=ES:es"
```

Respondió 200 y devolvió una lista de resultados con título, enlace y fecha (unos 30 en la prueba). Es una
dirección que Google no documenta, así que puede dejar de funcionar.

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

Si quieres que te avisen en vez de consultar, usa [Google Alerts](/es/herramientas/google-alerts/). Para ver una
noticia que se borró, la [Wayback Machine](/es/herramientas/wayback-machine/).
