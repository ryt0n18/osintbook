---
titulo: "WayMore"
descripcion: "Herramienta de terminal que reúne las URLs de un dominio desde el archivo de Wayback Machine y otras fuentes, con límites de frecuencia controlados."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

WayMore es una herramienta de código abierto que busca URLs de un dominio en varias fuentes: la Wayback Machine,
Common Crawl, AlienVault OTX, URLScan, VirusTotal y otras. Su objetivo es encontrar más enlaces que las herramientas
que consultan una sola fuente, y puede descargar las respuestas archivadas para buscar dentro de ellas.

En una investigación sirve para reconstruir qué páginas existieron en un sitio a lo largo del tiempo: rutas antiguas,
documentos que ya no están enlazados o parámetros que aparecían en el pasado. Los resultados son una lista de
direcciones, no una prueba de que cada una siga activa.

## Instalación

WayMore se instala con pip:

```bash
pip install waymore
```

El repositorio oficial, con las opciones de instalación con pipx o desde el código fuente, está en
[github.com/xnl-h4ck3r/waymore](https://github.com/xnl-h4ck3r/waymore).

## Ejemplo práctico

Para listar solo las URLs de un dominio de ejemplo:

```bash
waymore -i example.com -mode U
```

La opción `-i` indica el dominio, y `-mode U` pide solo URLs. El resultado se guarda en la carpeta de salida que
indique la herramienta; revisa las direcciones antes de usarlas, porque muchas pueden ya no existir.

## Requisitos y limitaciones

- Python 3.9 o superior y pip.
- Algunas fuentes necesitan claves de API, como VirusTotal. Sin ellas, esas fuentes no devuelven resultados.
- Las APIs de los archivos limitan las peticiones. Con dominios grandes, la búsqueda puede tardar mucho.
- Un enlace archivado no significa que la página siga online ni que contenga lo que buscas.
- Usa la herramienta sobre dominios que administres o que investigues con una finalidad legítima.

## Errores frecuentes

- **Pocos resultados.** Comprueba qué fuentes se consultan y si faltan claves de API.
- **Demasiadas peticiones o cortes.** Reduce el número de peticiones por fuente con la opción de límite que indica la
  ayuda de la herramienta (`-lr`).
- **Muchos resultados sin valor.** Filtra por ruta con la entrada de dominio y ruta, en lugar de todo el dominio.

## Alternativas

Para consultar la Wayback Machine directamente, su propio buscador es suficiente. Wayback-Archive es otra herramienta
de línea de comandos para explorar el archivo.
