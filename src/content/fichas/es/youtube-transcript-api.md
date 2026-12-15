---
titulo: "YouTube Transcript API"
descripcion: "Biblioteca de Python que obtiene subtítulos y transcripciones de vídeos públicos de YouTube, también los automáticos. Respeta los derechos de autor."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

YouTube Transcript API es una biblioteca de código abierto para Python que obtiene los subtítulos de un vídeo
público de YouTube, también los generados automáticamente, y permite pedir un idioma o traducirlos. No usa un
navegador en segundo plano. No es un servicio oficial de YouTube.

En una investigación sirve para convertir en texto el contenido hablado de un vídeo público y buscarlo, citarlo o
compararlo con otras fuentes. El resultado es texto de terceros: su uso debe respetar los derechos de autor y las
condiciones de YouTube.

## Instalación

La biblioteca se instala con pip y necesita Python 3.8 o superior:

```bash
pip install youtube-transcript-api
```

El repositorio oficial, con la documentación completa, está en
[github.com/jdepoix/youtube-transcript-api](https://github.com/jdepoix/youtube-transcript-api).

## Ejemplo práctico

Un script corto que pide los subtítulos de un vídeo público en español o inglés. Sustituye `VIDEO_ID` por el
identificador de un vídeo propio o de dominio público:

```python
from youtube_transcript_api import YouTubeTranscriptApi

ytt_api = YouTubeTranscriptApi()
transcript = ytt_api.fetch("VIDEO_ID", languages=["es", "en"])
```

El identificador es la parte final de la URL del vídeo, después de `v=`.

## Requisitos y limitaciones

- Python 3.8 o superior y pip.
- Solo funciona con vídeos que tengan subtítulos o transcripciones disponibles en el idioma pedido.
- YouTube puede limitar o bloquear las peticiones desde algunas direcciones IP.
- No es un servicio oficial: YouTube puede cambiar su funcionamiento y romper la biblioteca.
- No redistribuyas las transcripciones completas de vídeos ajenos. Cita los fragmentos necesarios y enlaza el vídeo.

## Errores frecuentes

- **El vídeo no tiene subtítulos en ese idioma.** Pide otro idioma o comprueba si el vídeo tiene subtítulos.
- **Error de conexión o bloqueo.** Espera un rato o cambia de red. Si persiste, revisa las incidencias del repositorio.
- **La biblioteca deja de funcionar tras una actualización de YouTube.** Actualiza el paquete con
  `pip install --upgrade youtube-transcript-api`.

## Alternativas

yt-dlp descarga vídeos y también puede bajar sus subtítulos desde la línea de comandos. Es más amplia, pero no
devuelve el texto directamente dentro de un programa de Python.
