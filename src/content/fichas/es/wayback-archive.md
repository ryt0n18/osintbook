---
titulo: "Wayback-Archive"
descripcion: "Descarga un sitio web entero a partir de sus copias de la Wayback Machine, para tenerlo en tu equipo aunque ya no esté en línea."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

Wayback-Archive es una herramienta de línea de comandos, escrita en Python, que reconstruye un sitio web a
partir de las copias que la Wayback Machine ha guardado de él. Recorre las páginas archivadas, descarga sus
archivos (HTML, hojas de estilo, imágenes) y los deja en una carpeta que puedes abrir sin conexión.

Sirve para conservar un sitio que ya no existe o que está cambiando, y para tener una copia local con la que
comparar. Si solo necesitas ver una página archivada concreta, la propia Wayback Machine es más rápida. Esta
herramienta es útil cuando quieres un conjunto de páginas o el sitio completo.

Cuando una captura es un error archivado o una página de desafío de Cloudflare, la herramienta la sustituye
por la captura buena más cercana.

## Instalación

Necesitas Python 3.10 o posterior. La forma recomendada es instalarla con `pipx`, que la aísla del resto de
programas de Python:

```bash
pipx install wayback-archive
```

El proyecto documenta también la instalación con `pip` y desde el código fuente, en su
[guía de inicio oficial](https://geiserx.github.io/Wayback-Archive/getting-started/). Si ya tenías una versión
anterior, actualízala con `pipx upgrade wayback-archive`. Las versiones 1.4.6 y anteriores tienen un fallo
que permitía descargar contenido de hosts directamente; usa la **1.5.0 o posterior**.

## Ejemplo práctico

El proyecto recomienda empezar con una prueba corta. Usamos un dominio reservado, `example.com`, solo para
ilustrar las opciones:

```bash
wayback-archive --help
```

La ayuda lista todas las opciones: el límite de archivos (`--max-files`), la carpeta de salida y el
intervalo de fechas, entre otras. Con `--max-files` controlas cuántos archivos descarga, y así una primera
prueba tarda poco. Quitándolo, descarga el sitio completo. La
[documentación de configuración](https://geiserx.github.io/Wayback-Archive/configuration/) explica cada
variable de entorno y cada línea del archivo `.env`.

## Requisitos y limitaciones

- Python 3.10 o posterior, y conexión a internet durante la descarga.
- Solo llega a lo que la Wayback Machine capturó. Las páginas que nadie visitó, las que se excluyeron con
  `robots.txt` o las que pedían inicio de sesión pueden faltar.
- En un sitio grande, una descarga corta puede no traer una hoja de estilo que solo se carga mediante
  `@import`, porque el rastreo sigue el orden en que encuentra los archivos.
- El resultado es una copia de estáticos. Los formularios y las partes que dependen de un servidor no
  funcionan.

## Errores frecuentes

- **«pipx: command not found».** Instala pipx con el gestor de paquetes de tu sistema o con
  `python -m pip install --user pipx` y reinicia la terminal.
- **Una versión antigua con fallos.** Ejecuta `pipx upgrade wayback-archive`. Si la instalación se hizo con
  Python 3.9, hay que reinstalarla con un Python 3.10 o posterior.
- **La copia se queda corta.** Es normal con una descarga limitada. Quita `--max-files` para bajar todo, o
  comprueba que la Wayback Machine tiene capturas de esas páginas.

## Alternativas

Para ver una página archivada concreta, usa la Wayback Machine directamente. Si necesitas guardar una sola
página como un único archivo, un guardado de página completa como Monolith es más sencillo.
