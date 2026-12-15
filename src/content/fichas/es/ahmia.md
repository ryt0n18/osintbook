---
titulo: "Ahmia"
descripcion: "Buscador de servicios onion de la red Tor, libre y accesible desde la web normal. Filtra el material de abuso infantil con una lista de bloqueo pública."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Ahmia es un **buscador de servicios onion**: sitios que solo se alcanzan a través de la red Tor. Lo fundó y lo dirige el investigador de seguridad Juha Nurmi, y su objetivo declarado es ser el buscador de referencia para esa parte de internet.

Para una investigación, lo importante es:

- Puedes **buscar desde la web normal** (`ahmia.fi`). Para abrir un servicio `.onion` que aparezca en los resultados necesitas el Navegador Tor.
- La web publica una **lista de bloqueo** y filtra el material de abuso sexual infantil. Aun así, no garantiza que todo lo demás sea inofensivo.
- Su código es libre. El repositorio `ahmia-site` (la web de búsqueda) tiene licencia BSD de tres cláusulas. La organización también publica los componentes del índice (`ahmia-index`) y del rastreador (`ahmia-crawler`).

Es una herramienta de uso defensivo: sirve para comprobar si tu organización o tu marca aparece en servicios onion, o si tu propio servicio onion está indexado.

## Instalación

No hay nada que instalar. Entra en [ahmia.fi](https://ahmia.fi/) desde cualquier navegador. Para abrir un resultado `.onion` usa el Navegador Tor, del Tor Project, nunca un navegador normal.

Si quieres montar tu propio buscador, el código está en la organización [ahmia](https://github.com/ahmia) de GitHub.

## Ejemplo práctico

Caso: trabajas en la seguridad de Ejemplo S.A., una empresa ficticia, y quieres saber si alguien publica en la red Tor una página que se hace pasar por su portal de acceso.

1. Entra en `ahmia.fi` y busca el nombre de la marca (`Ejemplo S.A.`) y variantes (`ejemplo sa login`, `ejemplo.test`).
2. Mira solo los títulos y las descripciones de los resultados. **No abras ni descargues nada** que no necesites.
3. Si un resultado parece una copia de vuestro portal, anota el título, la fecha de la búsqueda y la palabra con la que lo encontraste. Pásalo a quien gestione los incidentes en tu organización.
4. Repite la búsqueda cada cierto tiempo con las mismas palabras y guarda las notas con fecha, para ver si aparece algo nuevo.

Aquí no se muestra salida: los resultados cambian con el tiempo y dependen de lo que el buscador tenga indexado.

## Requisitos y limitaciones

- Solo conoce los servicios que ha indexado o que le han enviado. **No ve todo lo que hay en Tor**: que algo no aparezca no significa que no exista.
- Un resultado no está verificado: puede ser una estafa, una copia o un servicio caído.
- Para abrir un resultado `.onion` hace falta el Navegador Tor.

## Errores frecuentes

- **Un resultado no carga** → el servicio puede estar caído, algo habitual en la red Tor. Si es `.onion`, ábrelo con el Navegador Tor.
- **No aparece un servicio que sabes que existe** → prueba otras palabras. Puede que no esté en el índice.
- **Te avisan de que hay copias falsas de Ahmia** → es una advertencia de la propia web. Entra siempre escribiendo `ahmia.fi` o desde el enlace que indica la web, nunca desde un enlace de terceros.

## Alternativas

Ahmia es la opción más sencilla y de código abierto para buscar servicios onion desde la web normal. Para la parte pública de una marca o un dominio, combínalo con urlscan.io o con crt.sh, que cubren otras fuentes de la web normal.
