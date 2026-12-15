---
titulo: "SingleFile"
descripcion: "Extensión de navegador que guarda una página completa, con sus estilos, imágenes y fuentes, en un único archivo HTML para leerla sin conexión."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

SingleFile es una extensión de código abierto que guarda la página que estás viendo en un único archivo HTML.
Incluye los estilos, las imágenes, las fuentes y los marcos de la página, de modo que el archivo se ve igual
sin conexión.

En una investigación sirve para conservar lo que aparece en pantalla en un momento dado: una publicación, un
perfil público o una nota de prensa. Como el archivo se guarda en tu equipo, puedes citarlo o guardarlo con
la fecha de captura. El proyecto también ofrece una versión de línea de comandos, para automatizarlo.

## Instalación

SingleFile se instala desde la tienda oficial de cada navegador. El proyecto enlaza todas en su web
oficial, [getsinglefile.com](https://www.getsinglefile.com):

- Chrome, Brave y otros navegadores basados en Chromium: Chrome Web Store.
- Firefox, y Firefox para Android: addons.mozilla.org.
- Microsoft Edge: Microsoft Edge Add-ons.
- Safari, en macOS e iOS: la app «SingleFile for Safari» de la App Store.

Comprueba que el desarrollador es **Gildas Lormeau** antes de instalarla. Para guardar, pulsa el botón de
SingleFile en la barra de herramientas. Pulsarlo otra vez mientras procesa cancela la acción.

## Ejemplo práctico

Abre una página de prueba, por ejemplo `https://example.com`, un dominio reservado para documentación.
Cuando termine de cargar, pulsa el botón de SingleFile. Se descarga un archivo `.html` con el nombre de la
página. Ábrelo desde el explorador de archivos: verás la página tal como estaba, aunque hayas desconectado el
equipo.

## Requisitos y limitaciones

- Un navegador compatible y la tienda de extensiones de ese navegador.
- Para guardar un archivo que ya está en tu equipo, activa en los ajustes de la extensión la opción de
  permitir el acceso a archivos locales.
- No guarda las páginas de las tiendas de extensiones (Chrome Web Store, addons.mozilla.org) por motivos de
  seguridad.
- Las páginas muy grandes, con muchos vídeos, pueden generar archivos de muchos megabytes.
- Lo que solo aparece al hacer clic, desplazarse o iniciar sesión solo se guarda si ya estaba cargado en
  pantalla.

## Errores frecuentes

- **El botón no hace nada en una página local.** Activa el acceso a archivos locales en los ajustes de la
  extensión.
- **La extensión no se puede usar en una página de la tienda.** Es una restricción de seguridad del
  navegador, no un fallo.
- **El archivo sale incompleto.** Espera a que la página termine de cargar antes de pulsar el botón. Si
  persiste, guarda la página en una ventana de incógnito o restablece los ajustes de la extensión.

## Alternativas

Si prefieres la terminal o necesitas automatizar capturas, un guardado de página completa desde línea de
comandos como Monolith cubre el mismo objetivo sin navegador. La extensión es más cómoda para una captura
puntual.
