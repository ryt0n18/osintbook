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

Caso: quieres ver qué PDF públicos hay en tu dominio `example.com` y comprobar que no se haya filtrado nada.

1. Entra en [search.brave.com](https://search.brave.com).
2. Busca `site:example.com filetype:pdf` para listar los PDF de ese dominio.
3. Afina con una frase exacta: `"informe interno" site:example.com filetype:pdf`.
4. Busca páginas con una palabra en el título: `intitle:contacto site:example.com`.
5. Limita por idioma y país: `site:example.com lang:es loc:es`.
6. Excluye ruido con `-`: `site:example.com -inpage:blog`.

Otros operadores de su ayuda: `ext:`, `inbody:`, `+`, y los lógicos `AND`, `OR` y `NOT`.

Brave limita las consultas automáticas, así que aquí no se muestra una salida; estos son los pasos.

## Requisitos y limitaciones

- Es un buscador general: para temas muy específicos, contrasta con otro buscador.
- Brave ofrece también una API de pago para programas; consulta sus precios en la web antes de contar con ella.

## Errores frecuentes

- **Un operador no hace nada** → no pongas espacio tras los dos puntos (`site:example.com`, no `site: example.com`).
- **El idioma no coincide** → usa `lang:` con el código de dos letras (`lang:es`) y `loc:` para el país.
- **Error 429 desde un programa** → estás haciendo demasiadas peticiones; usa la API oficial en lugar de la web.

## Alternativas

DuckDuckGo tiene una sintaxis más reducida. Mojeek
tiene otro índice independiente, por lo que es útil para contrastar. Startpage
prioriza la privacidad de quien busca.
