---
titulo: "Google"
descripcion: "El buscador más usado. Con sus operadores (site:, filetype:, comillas, fechas) encuentras documentos y páginas concretas, por ejemplo lo que tu web expone."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Google es el buscador general de referencia. Para OSINT lo importante no es la caja de búsqueda sino los
**operadores**: pequeñas reglas que afinan la consulta. Según su ayuda oficial, los más útiles son:

- `"frase exacta"` entre comillas: busca esas palabras juntas y en ese orden.
- `site:dominio.com`: limita los resultados a un sitio o dominio.
- `filetype:pdf`: solo documentos de ese tipo.
- `-palabra`: excluye una palabra.
- `before:` y `after:`: limitan por fecha (un año, o una fecha completa como `2025/11/01`).

No dejes espacio entre el operador y el término: `site:example.com` funciona; `site: example.com`, no. Se pueden
combinar. Además, la **Búsqueda avanzada** (en «Herramientas», bajo la caja de búsqueda) ofrece lo mismo con
formulario.

## Instalación

No hace falta instalar nada: entra en [google.com](https://www.google.com). Para investigar, conviene un navegador
o una ventana privada sin sesión iniciada, para que tu historial no condicione los resultados.

## Ejemplo práctico

Caso defensivo: quieres saber **qué documentos de tu propia organización** (ficticia: `example.com`) son públicos.

1. Busca `site:example.com filetype:pdf`. Verás solo los PDF del dominio que Google tiene en su índice.
2. Afina por tema: `site:example.com filetype:pdf "uso interno"`. Si aparece algo que no debería ser público,
   anota la dirección.
3. Repite con otros tipos: `filetype:xlsx`, `filetype:docx`.
4. Limita a lo más reciente: añade `after:2025`.
5. Excluye ruido: `-site:blog.example.com` quita un subdominio de los resultados.
6. Retira del servidor lo que no debía estar y deja registro de qué era y cuándo lo encontraste.

Guarda las consultas que funcionan: son tu plantilla para la próxima revisión.

## Requisitos y limitaciones

- Google solo muestra lo que ha indexado: no ve contenido tras un inicio de sesión ni páginas que bloquean a su
  robot.
- Los resultados dependen de tu región, de tu idioma y de tu historial si has iniciado sesión.
- Los resultados son una pista, no una prueba: confirma lo importante en la fuente original.
- Las copias en caché de Google no se pueden dar por supuestas: para ver versiones antiguas usa un archivo web.

## Errores frecuentes

- **El operador no hace nada** → sobra un espacio entre el operador y el término (`site: example.com`).
- **Salen resultados distintos a los de otra persona** → es la personalización. Usa una ventana privada.
- **Te pide comprobar que no eres un robot** → has lanzado muchas consultas seguidas. Espera un rato y sigue a mano.
- **Un documento que borraste sigue saliendo** → el índice tarda en actualizarse; confirma que ya no responde en la
  dirección original.

## Alternativas

Usa también **Bing** y **Yandex**: cada buscador indexa cosas distintas y a veces uno encuentra lo que otro no.
Para artículos académicos, Google Scholar.
