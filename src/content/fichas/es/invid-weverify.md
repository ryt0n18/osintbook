---
titulo: "InVID-WeVerify Verification Plugin"
descripcion: "Extensión gratuita para Chrome y Firefox que ayuda a verificar vídeos e imágenes: fotogramas, búsqueda inversa, metadatos, ampliación y forense."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

El InVID-WeVerify Verification Plugin es una **extensión de navegador** pensada para periodistas y verificadores de
datos. La crearon los proyectos europeos InVID y WeVerify, hoy continúa en el proyecto vera.ai, y su código es
abierto. En las tiendas de extensiones aparece con el nombre «Fake news debunker» (desmentidor de bulos).

Reúne en un solo panel las herramientas que se usan para comprobar si una imagen o un vídeo es lo que dice ser:

- **Análisis de vídeo**: contexto de vídeos de YouTube y Facebook, con ubicación si se detecta y comentarios
  relevantes.
- **Fotogramas clave**: trocea un vídeo en imágenes para poder buscarlas una a una.
- **Miniaturas**: lanza la búsqueda inversa de las cuatro miniaturas de un vídeo de YouTube en varios buscadores.
- **Búsqueda inversa de imágenes**: en Google, Yandex, TinEye y otros, con un clic derecho sobre la imagen.
- **Lupa**: amplía y mejora una imagen para leer carteles, rótulos o texto pequeño.
- **Metadatos**: lee los datos EXIF de una foto JPEG o de un vídeo mp4, con las coordenadas si las tiene.
- **Derechos de vídeo**: resume las condiciones de reutilización de un vídeo.
- **Forense de imagen**: filtros para detectar retoques.
- **Búsqueda en Twitter por intervalo de tiempo**: afina una búsqueda avanzada entre dos momentos.

## Instalación

Se instala desde la tienda oficial de tu navegador, con el botón de añadir. Hay versión para Chrome
y para Firefox; los enlaces están en la ficha. Cuando termine, fija el icono en la barra del
navegador.

## Ejemplo práctico

Caso: te llega un vídeo de una supuesta inundación publicado en YouTube y quieres saber si es reciente o es antiguo
y reciclado. La extensión se usa desde el navegador, así que aquí no se muestra una salida; estos son los pasos.

1. Abre la página del vídeo en YouTube y copia su dirección.
2. Abre la extensión desde su icono y entra en **Análisis de vídeo** (o haz clic derecho sobre el enlace del vídeo
   y elige la opción de análisis de InVID). Pega la dirección y pulsa analizar. Revisa la fecha de publicación,
   el canal, la ubicación si se detecta y los comentarios.
3. Pasa a **Miniaturas**. Se abren pestañas con la búsqueda inversa de las miniaturas: mira si el mismo vídeo
   aparece publicado antes de la fecha del supuesto suceso.
4. Si hace falta más detalle, usa **Fotogramas clave** con la misma dirección. Haz clic derecho sobre un fotograma
   y lanza la búsqueda inversa en varios buscadores.
5. Ampliar con la **Lupa** carteles, rótulos o matrículas visibles ayuda a situar el lugar.
6. Anota qué has encontrado y dónde. Una coincidencia anterior es una pista fuerte, pero no concluyente.

Para una foto, abre la imagen, haz clic derecho y elige la búsqueda inversa, y usa **Metadatos** para ver si trae
coordenadas.

## Requisitos y limitaciones

- Funciona en Chrome y Firefox.
- Algunos servicios que usa la extensión (los de las pestañas de análisis y fotogramas) son externos y, según la
  página oficial, no son de código abierto.
- El análisis de contexto cubre redes concretas, como YouTube, Facebook y Twitter. En otras plataformas tendrás que
  descargar el vídeo o usar los fotogramas.
- Una búsqueda inversa sin resultados no prueba que una imagen sea inédita.
- Los metadatos pueden estar borrados o haber sido alterados.

## Errores frecuentes

- **No aparecen los análisis de un vídeo** → el análisis de contexto solo sirve para ciertas plataformas, y puede
  tardar si el vídeo tiene muchos comentarios. Usa el botón de reprocesar.
- **La extensión no actualiza** → en Chrome, abre `chrome://extensions`, activa el modo de desarrollador y pulsa
  «Actualizar extensiones ahora», como indica su página oficial.
- **No encuentras una opción en el clic derecho** → la entrada de InVID aparece solo sobre imágenes y sobre enlaces
  de vídeo.

## Alternativas

TinEye y otros buscadores de imágenes hacen la búsqueda inversa por separado; la extensión los reúne. Para los
metadatos de un archivo concreto, ExifTool lee muchos más formatos y campos. Para trabajar con el vídeo en bruto,
yt-dlp descarga vídeos de muchas plataformas y deja el archivo para analizarlo con calma.
