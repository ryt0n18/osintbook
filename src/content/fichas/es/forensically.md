---
titulo: "Forensically"
descripcion: "Conjunto gratuito de herramientas para analizar imágenes que funcionan en el navegador: niveles de error, ruido, clonado de zonas y metadatos."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Forensically es un conjunto de herramientas de análisis forense de imágenes que se usan en el navegador. Lo creó Jonas Wagner, que lo presenta como una lupa: resalta detalles que a simple vista no se ven, pero no decide por sí mismo si una imagen es auténtica.

Reúne varias técnicas en una misma página. El **análisis de nivel de error (ELA)** compara la imagen con una versión recomprimida y señala zonas que se comportan de forma distinta. El **análisis de ruido** busca zonas con un ruido de fondo diferente al del resto. La **detección de clones** busca partes de la imagen repetidas. Además hay lectura de **metadatos** y de **geoetiquetas**, comprobación de la cadena de autenticidad **C2PA** y extracción de textos.

En una investigación sirve para revisar una imagen que sospechas que ha sido editada, para leer sus metadatos (cámara, fecha, programa de edición) o para ver si contiene coordenadas.

## Instalación

No hay nada que instalar. Se abre la página en [29a.ch/photo-forensics](https://29a.ch/photo-forensics/) y se usa en el navegador. Según las preguntas frecuentes de la web, la imagen no se sube a ningún servidor: se queda en tu equipo. Además, funciona sin conexión en navegadores modernos.

## Ejemplo práctico

Imagina que tienes una fotografía de tu propia calle que quieres revisar antes de publicarla, para comprobar qué información lleva dentro:

1. Carga la imagen en la página.
2. Abre la lectura de **metadatos**. Mira el modelo de la cámara, la fecha de captura y si aparece algún programa de edición. Si hay coordenadas, aparecerán en la sección de geoetiquetas.
3. Con el **ELA**, ajusta la calidad JPEG a la de la imagen original (el autor recomienda igualarla). Busca zonas que se iluminen de forma muy distinta al resto.
4. Con la **detección de clones**, revisa si hay zonas repetidas, por ejemplo en un cielo o en un muro. Ten en cuenta que los fondos lisos dan falsos positivos.
5. Con el **análisis de ruido**, compara zonas: una parte añadida o retocada suele tener un ruido distinto.
6. Anota qué ves en cada pestaña y qué te hace sospechar, con capturas si las necesitas.

Esta ficha no incluye salida: los pasos describen las pestañas que la web ofrece, sin una imagen real analizada.

## Requisitos y limitaciones

- Navegador moderno. No necesita cuenta.
- La propia página dice que es una lupa y no un juez: no permite afirmar si una imagen es auténtica o no.
- Un resultado de ELA no basta para decir que hay edición: las compresiones previas de la imagen pueden producir el mismo patrón.
- Los metadatos pueden faltar o haber sido modificados. Muchas plataformas los eliminan al publicar la imagen.
- La web no enlaza el código fuente de la herramienta, así que no puedes revisar cómo calcula los resultados.

## Errores frecuentes

- **Toda la imagen se ve con mucho contraste en el ELA** → la imagen ha sido recomprimida varias veces, o la calidad JPEG configurada no coincide con la original. Ajusta la calidad y compara.
- **La detección de clones marca zonas en el cielo o en una pared lisa** → los fondos uniformes dan coincidencias sin que haya copia. Ignóralos si no tienen sentido en la escena.
- **No aparecen coordenadas** → la imagen puede no tenerlas. Muchas redes sociales quitan los metadatos al publicar.

## Alternativas

Para leer metadatos en línea de comandos y con más detalle, [ExifTool](https://exiftool.org) es la referencia habitual. Para verificar imágenes y vídeos que circulan en redes, [InVID-WeVerify](https://www.invid-project.eu/tools-and-services/invid-verification-plugin/) reúne herramientas de verificación y contexto. Forensically es más útil cuando quieres inspeccionar la propia imagen de forma visual.
