---
titulo: "Mutagen"
descripcion: "Biblioteca de Python para leer y editar las etiquetas de metadatos de audio y vídeo, como ID3 o APEv2. Código abierto y sin dependencias externas."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

Mutagen es una biblioteca de código abierto para Python que lee y edita las etiquetas de metadatos de ficheros de
audio, como ID3 en MP3 o las etiquetas de formatos como FLAC y Ogg. Usa solo la biblioteca estándar de Python y su
código se distribuye bajo GPL-2.0-or-later.

En una investigación sirve para revisar qué información llevan dentro los ficheros de audio que recibes: fecha de
creación, programa que los generó, autor o nombre del equipo, si el dato está en las etiquetas. Es un análisis de
metadatos, no una prueba de origen por sí sola.

## Instalación

Mutagen necesita Python 3.10 o superior y se instala con pip:

```bash
pip install mutagen
```

La documentación oficial y el código están en [github.com/quodlibet/mutagen](https://github.com/quodlibet/mutagen),
y la página del paquete en [pypi.org/project/mutagen](https://pypi.org/project/mutagen/).

## Ejemplo práctico

Un script corto que lee un fichero de audio propio o de dominio público:

```python
from mutagen import File

f = File("ejemplo.mp3")
print(f.info.length)
print(f.tags)
```

`f.info.length` muestra la duración en segundos y `f.tags` las etiquetas del fichero. Si el formato no tiene
etiquetas, el resultado puede ser vacío.

## Requisitos y limitaciones

- Python 3.10 o superior y pip.
- Solo lee y escribe metadatos. No reconstruye ni recupera audio borrado.
- Las etiquetas pueden estar falsificadas o ser incompletas: no son prueba por sí mismas.
- Quitar metadatos de un fichero que no es tuyo puede alterar una prueba. Trabaja siempre sobre una copia.

## Errores frecuentes

- **`ModuleNotFoundError: No module named 'mutagen'`.** Está instalada en otro entorno de Python. Usa el mismo intérprete.
- **`f` es `None`.** El formato no está soportado o el fichero no es de audio. Comprueba la extensión y el contenido.
- **Las etiquetas aparecen vacías.** Muchos programas no guardan etiquetas, o las guardan en otro formato del mismo fichero.

## Alternativas

ExifTool lee metadatos de imágenes, vídeos y documentos con un alcance mucho más amplio, aunque desde la línea de
comandos y sin biblioteca para Python.
