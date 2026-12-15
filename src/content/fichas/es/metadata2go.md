---
titulo: "Metadata2Go"
descripcion: "Visor web gratuito de metadatos (EXIF) de fotos, PDF, Word y vídeo: ves la información oculta de un archivo sin instalar nada."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Metadata2Go es un visor de **metadatos** en el navegador. Un archivo digital lleva datos que no se ven al abrirlo:
la cámara que tomó una foto, la fecha de creación, el programa con el que se guardó un documento, el autor o, en
algunas fotos, las coordenadas GPS. A esa información se le llama metadatos, y en las fotos suele guardarse en un
bloque llamado **EXIF**.

En una investigación sirve para revisar qué datos ocultos trae un archivo que ya tienes: comprobar si una imagen
fue editada, ver de qué dispositivo procede o localizar las fechas de un documento. Es lo primero que conviene mirar
antes de publicar tus propias fotos o documentos.

La web no pide instalación ni cuenta para leer metadatos. Acepta casi cualquier tipo de archivo (fotos, PDF, Word,
Excel, vídeo o audio) y muestra cada campo con su nombre.

## Instalación

No hay nada que instalar. Entra en [metadata2go.com](https://www.metadata2go.com), elige el visor de metadatos y
sube el archivo desde tu equipo. El resultado sale en una tabla que puedes guardar como PDF.

Ten en cuenta que el archivo se envía a sus servidores. Si es sensible, usa una herramienta local, como ExifTool.

## Ejemplo práctico

Quieres comprobar qué datos conserva una foto que vas a publicar. Usa una foto propia, tomada con tu móvil:

1. Abre la página del visor de metadatos.
2. Sube el archivo `foto_propia.jpg`.
3. Revisa la tabla: el fabricante y modelo del dispositivo, la fecha de captura y, si existen, las coordenadas GPS.
4. Si aparece el GPS, bórralo antes de publicar la foto (ExifTool puede hacerlo con `exiftool -gps:all= foto_propia.jpg`).

Aquí no se muestra una salida real: la foto de ejemplo es tuya y no la incluimos. Lo importante es el procedimiento: lo
que aparece en la tabla es lo que cualquiera que descargue la imagen también puede leer.

## Requisitos y limitaciones

- Necesitas un navegador y conexión. No hace falta cuenta para leer metadatos.
- El uso gratuito admite archivos de hasta 1 GB. Los planes de pago suben ese límite y añaden funciones.
- Los archivos se suben a un servidor de terceros. No lo uses con documentos confidenciales ni con imágenes de
  personas reales sin permiso.
- Lo que muestra depende de lo que conserve el archivo. Muchas redes sociales y apps de mensajería borran el GPS al
  enviar una foto, así que no siempre aparece.

## Errores frecuentes

- **El archivo no sube o da error de tamaño** → el uso gratuito llega a 1 GB. Comprime el archivo o divídelo.
- **No aparecen coordenadas GPS** → el archivo ya pasó por una red social o un mensajero que las eliminó, o la cámara
  no las guardó. No es un fallo de la web.
- **Los campos salen con nombres técnicos** → es normal en EXIF. Busca el nombre del campo en la documentación de
  ExifTool para entender su significado.

## Alternativas

Si necesitas trabajar sin subir archivos a internet, **ExifTool** lee y modifica metadatos de muchos formatos desde
la terminal, en tu propio equipo. Para una consulta puntual de una foto, Metadata2Go sirve; para material sensible,
usa una herramienta local.
