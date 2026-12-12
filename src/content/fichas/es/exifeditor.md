---
titulo: "EXIFEditor: ver y borrar metadatos de fotos en el navegador"
descripcion: "Visor y editor de metadatos EXIF que funciona en el navegador, según su web sin subir las fotos. Sirve para quitar la ubicación GPS antes de publicar."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

EXIFEditor es una web para ver, cambiar o borrar los metadatos EXIF de una foto: modelo de cámara, fecha y hora,
software de edición y, si existe, la ubicación GPS. Según la propia web, el procesado se hace en tu navegador y las
fotos no se suben a ningún servidor.

Sirve para dos cosas. La primera, ver qué revela una imagen antes de publicarla. La segunda, quitar la ubicación y
otros datos privados de tus fotos. En investigación también permite leer los metadatos de una imagen propia o de
dominio público.

El mismo proceso que borra datos también puede cambiarlos. Modificar la fecha o el lugar de una foto para hacerla pasar
por otra puede ser un engaño o una manipulación de pruebas. Usa la herramienta para proteger tus fotos, no para
falsificarlas.

## Instalación

No hay nada que instalar. Abre exifeditor.io y elige una foto de tu equipo. Puedes comprobar que el archivo no sale
de tu equipo mirando la pestaña de red del navegador tras cargar la foto.

## Ejemplo práctico

Quitar la ubicación de una foto tuya antes de subirla a una red social:

1. Abre exifeditor.io y carga una foto tuya. No uses fotos de terceros.
2. Revisa la sección de GPS. Si aparecen coordenadas, la foto revela dónde se tomó.
3. Borra los campos de GPS y guarda la copia nueva. Conserva la original.
4. Vuelve a abrir la copia y comprueba que ya no aparecen coordenadas.
5. Publica solo la copia.

ExifTool, desde la línea de comandos, también permite borrar solo los campos GPS y tiene más control sobre el resultado.

## Requisitos y limitaciones

- Trabaja con los metadatos que contiene el archivo. Si el archivo se recomprime o se cambia de formato, algunos
  datos pueden desaparecer.
- Compara siempre el resultado con la copia que vas a publicar, no con el original.
- La interfaz está en inglés.

## Errores frecuentes

- **Sigue apareciendo el GPS** → comprueba el archivo guardado, no el que tienes abierto. Si persiste, vuelve a borrar
  los campos de ubicación y guarda de nuevo.
- **Dudas de que la foto no se suba** → no cargues fotos sensibles mientras no hayas comprobado la red del navegador.
- **Quieres ver los datos de un archivo de otro formato** → la herramienta trabaja con las imágenes habituales. Para
  otros tipos de archivo, mira las propiedades del documento o usa una herramienta de metadatos específica.

## Alternativas

ExifTool es la alternativa de referencia desde la línea de comandos, con más control sobre cada campo. Para una
explicación general del problema, consulta las guías de privacidad enlazadas en esta ficha.
