---
titulo: ExifTool
descripcion: "Lee, edita y borra los metadatos de fotos, vídeos, PDF y documentos: fecha, cámara, programa y coordenadas GPS. Gratis y de código abierto."
actualizada: 2026-12-03
---

## Qué es y para qué sirve

ExifTool es la referencia para trabajar con **metadatos**: la información que un archivo guarda sobre sí
mismo. En una foto puede incluir la fecha y hora de la toma, el modelo de cámara o móvil, el programa con el
que se editó y, si el GPS estaba activado, las coordenadas del lugar.

En una investigación sirve para comprobar si una imagen es lo que dice ser: si la fecha encaja, si pasó por
un editor o si el dispositivo coincide con el que se afirma. Funciona con cientos de formatos, no solo
fotos: vídeos, audio, PDF y documentos de Office.

También es una herramienta de **protección**: con un comando borras los metadatos antes de publicar una foto
tuya. Es software libre, lo desarrolla Phil Harvey desde 2003 y se actualiza casi cada semana.

## Instalación

- **Windows**: descarga el ejecutable de 64 bits desde la web oficial, descomprímelo y renombra
  `exiftool(-k).exe` a `exiftool.exe`. Puedes arrastrar una foto sobre el `.exe` para ver sus datos o usarlo
  desde la terminal.
- **macOS**: la opción más cómoda es el paquete `.pkg` de la web oficial. Si macOS lo bloquea por venir de un
  «desarrollador no identificado», ábrelo con clic derecho → Abrir. La alternativa es la distribución completa
  en Perl, con los comandos de esta ficha.
- **Linux**: descarga la distribución `Image-ExifTool-…tar.gz` desde la web oficial y sigue los comandos
  (necesitas Perl, que casi todas las distribuciones traen). Cambia `13.64` por la versión que descargues.

Comprueba la instalación con `exiftool -ver`. Esta ficha se probó con la versión 13.64 en Linux; el archivo
descargado coincidía con la suma SHA-256 publicada en la web oficial.

## Ejemplo práctico

Tenemos `foto_ejemplo.jpg`, una imagen preparada con metadatos ficticios. Leemos los campos que más interesan:

```bash
exiftool -Make -Model -Software -Artist -DateTimeOriginal -GPSPosition foto_ejemplo.jpg
```

Salida:

```text
Make                            : Cámara Ficticia
Camera Model Name               : Modelo X
Software                        : Editor de ejemplo 2.1
Artist                          : usuario_de_ejemplo
Date/Time Original              : 2026:05:14 18:32:07
GPS Position                    : 0 deg 0' 3.60" N, 0 deg 0' 7.20" E
```

- `Software` indica que la imagen pasó por un editor: no es necesariamente la original.
- Con `-n` las coordenadas salen en decimal (`0.001 0.002`), listas para pegar en un mapa.
- `exiftool -a -G1 -s foto_ejemplo.jpg` lo muestra todo, agrupado por bloque (EXIF, GPS, XMP…).

Para borrar los metadatos antes de compartir una foto tuya:

```bash
exiftool -all= foto_ejemplo.jpg
```

ExifTool guarda una copia del original como `foto_ejemplo.jpg_original`. Bórrala tú cuando compruebes el
resultado.

## Requisitos y limitaciones

- En Linux y macOS (distribución completa) necesita Perl. El ejecutable de Windows y el `.pkg` de macOS ya lo
  incluyen.
- Funciona solo en la terminal. Hay interfaces gráficas de terceros, pero no son del autor.
- La mayoría de redes sociales y apps de mensajería **borran los metadatos** al subir una imagen. Una foto
  descargada de ahí casi nunca conserva el GPS.
- Los metadatos se pueden editar con la misma facilidad con la que se leen. Son una pista, nunca una prueba
  por sí solos: contrástalos con lo que se ve en la imagen y con otras fuentes.

## Errores frecuentes

- **En Windows la ventana se abre y se cierra** → estás ejecutando el `.exe` sin argumentos. Arrastra una
  foto encima o úsalo desde la terminal.
- **`exiftool: command not found` en macOS** → `/usr/local/bin` no está en tu `PATH`. Añade
  `export PATH=$PATH:/usr/local/bin` a tu `~/.zprofile` y abre una terminal nueva.
- **Aparecen archivos `_original` por todas partes** → es la copia de seguridad. Añade `-overwrite_original`
  si no la quieres, pero solo cuando trabajes sobre copias.
- **No sale ningún dato GPS** → la foto no lo tenía o una plataforma lo eliminó. No es un fallo de ExifTool.

## Uso legal y responsable

Leer los metadatos de un archivo que te han enviado o que es público es legal, pero **usar las coordenadas
para localizar a una persona** sin un motivo legítimo puede ser acoso o vulnerar su privacidad (en la UE, el
RGPD). Editar metadatos para hacer pasar una imagen por otra puede ser falsificación. Úsalo para verificar
contenido, proteger tus propios archivos y en investigaciones con permiso o interés público. Más en nuestra
[guía de ética](/es/etica/).

## Alternativas

ExifTool es la opción más completa y la que usan muchas otras herramientas por debajo. Si solo quieres
mirar los datos de una foto suelta sin terminal, un visor web de EXIF es más rápido; elige uno que procese el
archivo en tu navegador y no lo suba a un servidor. Para borrar metadatos de documentos de forma masiva hay
herramientas centradas solo en limpiar.
