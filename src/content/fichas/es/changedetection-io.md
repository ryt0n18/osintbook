---
titulo: "Change Detection"
descripcion: "Vigila páginas web y te avisa cuando cambian su texto, un precio o un PDF. Programa libre que instalas tú, con historial de versiones y diferencias."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Change Detection (`changedetection.io`) es un programa que **revisa una web cada cierto tiempo y te avisa cuando
cambia**. Guarda cada versión que ve y te enseña las diferencias, palabra a palabra o línea a línea.

En una investigación te sirve para:

- Seguir una página que se actualiza sin avisar: una nota de prensa, un registro, una página de «quiénes somos».
- Detectar que alguien **borra o reescribe** algo. Tienes la versión anterior guardada en tu propio equipo.
- Vigilar solo una parte de la página (con selectores CSS, XPath o JSONPath) o un PDF.
- Recibir avisos por correo, Telegram, Discord, Slack o un webhook.

Es de código abierto. Lo instalas en tu ordenador o en un servidor y lo usas desde el navegador. Los mismos autores
ofrecen un servicio de pago ya montado; esta ficha trata del programa que instalas tú.

## Instalación

La forma más limpia es **Docker**: un solo comando (está en esta ficha) deja el servicio en
`http://127.0.0.1:5000`. Con Python, instala el paquete con `pip3` y arranca el programa indicando una carpeta
vacía para sus datos. En Windows, sigue la guía del wiki oficial. Hay también una extensión de Chrome para añadir la
página que estás viendo a tu instalación.

Los datos (las versiones guardadas) quedan en esa carpeta o en el volumen de Docker. Si no quieres exponerlo,
mantén el `127.0.0.1` del comando.

## Ejemplo práctico

Caso: quieres saber si una organización cambia su página de contacto. Usamos `https://example.com/contacto`
como dirección ficticia.

1. Abre `http://127.0.0.1:5000` y pega `https://example.com/contacto` en el cuadro para añadir una página nueva y
   confírmalo. Se guarda la primera versión.
2. Abre la página vigilada y, en los filtros, usa un selector CSS (por ejemplo `main`) para ignorar
   menús y pies de página que cambian sin interés.
3. Fija la frecuencia de revisión y añade una dirección de aviso en las notificaciones.
4. Cuando la página cambie, abre el historial y compara las dos versiones para ver qué texto se añadió o se quitó.

Para que sirva como prueba, anota la fecha de cada versión y guarda una captura o exporta el texto.

## Requisitos y limitaciones

- Necesitas algo donde dejarlo encendido: tu equipo, una Raspberry Pi o un servidor. Si está apagado, no revisa.
- Por defecto descarga con un cliente HTTP rápido: las webs que montan el contenido con JavaScript necesitan un
  navegador real (Playwright o WebDriver, según el wiki oficial).
- Si la página bloquea a los robots o exige iniciar sesión, la configuración se complica.
- Las direcciones locales y reservadas están bloqueadas por defecto; así evita que una URL maliciosa le haga
  consultar tu red interna.
- Las funciones de IA (resúmenes) envían el contenido a un proveedor externo que tú eliges: no las actives con
  contenido sensible.

## Errores frecuentes

- **Avisa de cambios constantes** → la página lleva algo que cambia siempre (fecha, contador, anuncios). Limita la
  vigilancia a una parte con un selector, o ignora ese texto.
- **No ve el contenido que ves en el navegador** → se carga con JavaScript. Cambia el método de descarga a uno
  basado en navegador.
- **Error de «dirección privada o reservada»** → la URL apunta a una IP local. Es una protección; solo se
  desactiva a propósito, con la variable de entorno que indica el mensaje.
- **No llegan los avisos** → revisa la dirección de notificación y usa el botón de prueba.

## Alternativas

Si no quieres montar nada y te basta con unas pocas páginas, Visualping funciona desde el navegador. Para ver cómo
era una web **antes** de empezar a vigilarla, usa la Wayback Machine: Change Detection solo guarda lo que ve desde
que lo añades.
