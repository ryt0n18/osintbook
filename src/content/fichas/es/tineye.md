---
titulo: "TinEye"
descripcion: "Buscador inverso de imágenes: sube una foto y descubre dónde más aparece en internet, cuál es la copia más antigua y si la han retocado."
actualizada: 2026-12-05
---

## Qué es y para qué sirve

TinEye es un **buscador inverso de imágenes**: en vez de escribir palabras, le das una foto y te dice en qué
webs ha encontrado esa misma imagen. Fue el primer servicio de este tipo y su índice supera los 87.000 millones
de imágenes, según su propia portada.

No se fija en el nombre del archivo ni en sus metadatos. Calcula una especie de **huella digital** de lo que se ve
en la imagen y la compara con todo su índice. Por eso encuentra copias recortadas, redimensionadas, con otros
colores o algo giradas.

En una investigación sirve sobre todo para:

- **Comprobar si una foto «nueva» es en realidad antigua**: muy útil contra la desinformación, cuando se reciclan
  imágenes de otros sucesos.
- Encontrar la **copia de mayor resolución** o la **primera publicación** conocida.
- Descubrir si una imagen es de un **banco de fotos** (por ejemplo, la foto de perfil de una cuenta falsa).
- Ver **versiones retocadas** de una misma imagen.

Lo que **no** hace: no reconoce caras ni objetos, así que no encuentra *otras* fotos de la misma persona o del
mismo lugar. Solo encuentra copias de la misma imagen.

## Instalación

No hay que instalar nada: entra en [tineye.com](https://tineye.com) y arrastra la imagen, pégala desde el
portapapeles, súbela con el botón o escribe la dirección web (URL) de la imagen.

Si buscas imágenes a menudo, instala la extensión oficial para tu navegador desde los enlaces de descarga de esta
ficha (Chrome, Firefox, Edge u Opera). Con ella basta con hacer clic derecho sobre cualquier imagen de una web y
elegir la opción de buscarla en TinEye.

No hay app para móvil, pero la web funciona bien desde el teléfono. No hace falta cuenta para el uso normal.

## Ejemplo práctico

Imagina que circula una foto de la Tierra vista desde el espacio con el texto «imagen tomada esta semana». Queremos
saber si es cierto. Usaremos una imagen de dominio público de la NASA, la del Apolo 17.

1. Guarda la imagen en tu equipo y arrástrala a la caja de búsqueda de TinEye.
2. TinEye muestra cuántas coincidencias ha encontrado y una lista de webs donde aparece.
3. Cambia el orden de los resultados con el menú de ordenación:
   - **Oldest** (las más antiguas primero): si aparecen copias de hace años, la foto no es de esta semana.
   - **Biggest Image**: la de más píxeles suele estar más cerca del original.
   - **Most Changed**: las versiones más editadas, útil para detectar montajes.
4. Escribe un dominio en el filtro (por ejemplo `nasa.gov`) para ver solo los resultados de esa web, o filtra por
   **colecciones** (Wikimedia, Flickr…) y **bancos de fotos**.
5. Pulsa **Compare Match** en un resultado: TinEye alterna tu imagen y la encontrada, alineadas, para que veas
   qué ha cambiado.

Fíjate en la **fecha en que TinEye vio cada copia por primera vez**. Indica cuándo la encontró su rastreador, no
cuándo se hizo la foto, pero basta para desmontar un «tomada esta semana».

## Requisitos y limitaciones

- Gratis para **uso no comercial**. El uso comercial va por su API, de pago por paquetes de búsquedas.
- Solo acepta imágenes **JPEG, PNG, GIF, BMP, TIFF o WebP**.
- Su índice es grande pero no es internet entero: que no encuentre nada no prueba que la foto sea original. Puede
  que simplemente no la haya visto aún.
- Indexa poco de redes sociales cerradas y de mensajería, donde circula mucha desinformación.
- No guarda las imágenes que subes ni las añade a su índice, según su ayuda oficial.
- Por defecto oculta los resultados de webs que ya no existen. Marca **Include n results not available** para
  verlos: a veces la copia más antigua está ahí.

## Errores frecuentes

- **«TinEye could not read that image url»** → la web donde está la imagen no deja que TinEye la descargue (pasa,
  por ejemplo, con Wikimedia Commons) o el formato no es compatible. Descarga la imagen y súbela tú.
- **Cero resultados con una captura de pantalla** → recorta los bordes, barras y textos añadidos, y vuelve a buscar
  solo la parte de la foto.
- **Busca una persona y no salen otras fotos suyas** → TinEye no hace reconocimiento facial. Solo encuentra copias de
  la misma imagen.
- **El enlace del resultado no abre** → la página ha cambiado o ha desaparecido. Busca esa dirección en la
  Wayback Machine.

## Alternativas

TinEye destaca para encontrar copias exactas o retocadas y ordenarlas por fecha, y no guarda tus búsquedas. Si
buscas fotos **parecidas** (el mismo edificio desde otro ángulo, por ejemplo), los buscadores generalistas con
búsqueda por imagen dan más resultados, aunque con menos control. Lo habitual es pasar la misma imagen por varios
buscadores y comparar. Antes de buscar, revisa los metadatos del archivo con
ExifTool.
