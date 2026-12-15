---
titulo: "FOCA"
descripcion: "Busca documentos publicados en webs y analiza sus metadatos e información oculta: autores, software y datos internos. Solo Windows, código abierto."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

FOCA es una herramienta para encontrar documentos publicados en webs y analizar los metadatos e información oculta que
llevan dentro. Según su repositorio, trabaja sobre todo con documentos de Microsoft Office, OpenOffice y PDF, aunque
también analiza archivos de Adobe InDesign o SVG. Puede buscar documentos a través de Google, Bing y DuckDuckGo, y
también analizar archivos que ya tengas en tu equipo, incluidos los metadatos EXIF de las imágenes.

Su uso más útil es **defensivo**: revisar qué documentos publica tu organización y qué información llevan dentro antes
de que los vea cualquiera. En una auditoría sirve para:

- Detectar nombres de autor, software y versiones que no deberían ser públicos.
- Localizar documentos antiguos publicados sin revisar.
- Comprobar que los documentos se limpian de metadatos antes de publicarse.

## Instalación

No hay un comando de instalación. FOCA solo funciona en **Windows**. Descarga la versión que quieras desde la
[página de versiones](https://github.com/ElevenPaths/FOCA/releases) del repositorio oficial del autor, ElevenPaths.

Según el README, necesitas:

- Windows de 64 bits (versiones 7, 8, 8.1 o 10, según el repositorio).
- Microsoft .NET Framework 4.7.1.
- Microsoft Visual C++ 2010 x64 o superior.
- Una instancia de SQL Server 2014 o superior. Si al arrancar no encuentra una, FOCA pide una cadena de conexión.

Solo funciona en Windows, así que aquí no se muestra una salida; estos son los pasos.

## Ejemplo práctico

Quieres revisar los documentos públicos de tu propia organización, que en este ejemplo es `example.com`, un dominio
reservado.

1. Abre FOCA y crea un proyecto con un nombre claro, por ejemplo `auditoria-ejemplo`, y como dominio `example.com`.
2. Lanza la búsqueda de documentos. FOCA usa los buscadores que indicamos antes y muestra los archivos que encuentra.
3. Descarga los documentos que te interesen y pásalos por el análisis de metadatos.
4. Revisa los campos de autor, programa usado y fechas, y anota qué información sobra.
5. Antes de publicar un documento nuevo, elimina esos metadatos con las herramientas de tu programa de ofimática.

## Requisitos y limitaciones

- Es software libre con licencia GPL-3.0.
- El repositorio no tiene actividad desde diciembre de 2022 y la última versión publicada es de 2021. Puede no funcionar
  bien con versiones recientes de Windows o de SQL Server.
- Depende de los buscadores externos: los resultados cambian con el tiempo y con cada buscador.
- Úsala solo sobre documentos de tu organización o con permiso. Analizar archivos ajenos sin autorización no es un
  uso defensivo.

## Errores frecuentes

- **Pide una cadena de conexión a SQL Server** → instala SQL Server o indica una instancia existente, como se explica en
  el README del repositorio.
- **Faltan dependencias al arrancar** → instala .NET Framework 4.7.1 y Visual C++ 2010 x64.
- **No encuentra documentos** → los buscadores no tienen indexado el dominio. Prueba con otros términos o comprueba
  que el dominio es el correcto.

## Alternativas

ExifTool analiza los metadatos de muchos formatos desde la terminal y es multiplataforma, aunque no busca documentos
en internet. Para una auditoría completa, FOCA y ExifTool se complementan: uno localiza los archivos y el otro los
analiza con más detalle.
