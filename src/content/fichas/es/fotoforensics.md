---
titulo: "FotoForensics"
descripcion: "Analiza fotos con Error Level Analysis y sus metadatos para buscar pistas de retoques. Es un servicio público: sube solo imágenes que puedas publicar."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

FotoForensics es una web para analizar imágenes. Sus herramientas principales son el **Error Level Analysis** (ELA),
que muestra zonas de una foto JPEG con distinto nivel de compresión, y la lectura de **metadatos** (EXIF), que pueden
indicar la cámara, el software de edición o la fecha de creación.

En una investigación sirve para verificar fotos que circulan en redes o en noticias. Un ELA con zonas que destacan
puede indicar que una parte se pegó o se retocó, pero no lo prueba: hay compresiones normales que dan el mismo efecto.
Trata cada resultado como una pista que hay que contrastar con otras fuentes.

## Instalación

No hay nada que instalar. Entra en fotoforensics.com con un navegador actual y sube una imagen desde el formulario
de la página principal. Los tutoriales de la web explican cada resultado.

## Ejemplo práctico

Queremos revisar una imagen ficticia, «Foto de ejemplo», que alguien asegura que es original. Para no subir datos
de terceros, usa una imagen que tú mismo hayas creado o una de dominio público.

1. Sube la imagen y abre el resultado de **ELA**.
2. Mira si hay una zona con un nivel de compresión muy distinto al resto. Una zona de color uniforme, como un cielo, suele salir más oscura de forma natural.
3. Abre los **metadatos** y anota la cámara, el software y la fecha, si aparecen.
4. Compara lo que encuentras con otras fuentes: otras versiones de la foto, la fecha de publicación o la búsqueda inversa de la imagen.

## Requisitos y limitaciones

- **Es un servicio público.** La propia FAQ indica que no hay privacidad: las imágenes subidas pueden ser vistas por los
  administradores y por socios de investigación. No subas fotos de personas que no han dado permiso ni documentos
  personales, como carnés o facturas.
- Si necesitas privacidad, la FAQ menciona un servicio privado aparte, con otras condiciones.
- Los metadatos suelen desaparecer al subir una foto a redes sociales o al enviarla por mensajería. Su ausencia
  no prueba nada.
- El ELA se ve distinto según cómo se haya comprimido o redimensionado la imagen. Una captura de pantalla también altera el resultado.

## Errores frecuentes

- **El ELA sale casi todo oscuro o con bordes brillantes** → suele deberse a que la imagen se ha vuelto a guardar, reducido o recortado. No es prueba de manipulación.
- **No hay metadatos** → es lo habitual en imágenes de redes sociales. Busca la versión original.
- **Te preocupa lo que queda publicado** → el servicio es público, así que no subas nada que no quieras que se vea.

## Alternativas

Forensically hace análisis parecidos en el propio navegador, sin subir la imagen a un servidor ajeno. ExifTool
revisa los metadatos en tu equipo, con más detalle y sin subir nada. ImgOps reúne búsquedas inversas y análisis
de metadatos en una sola página.
