---
titulo: "BrowserLeaks"
descripcion: "Pruebas que muestran qué datos de tu navegador puede leer cualquier web: IP, WebRTC, huellas de canvas, WebGL o fuentes. Para revisar tu propia privacidad."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

BrowserLeaks es un conjunto de páginas de prueba. Cada una muestra un dato que un sitio web puede leer de tu
navegador sin pedirte permiso: tu IP, el tipo de navegador, la resolución de pantalla o la lista de fuentes
instaladas. También incluye pruebas de «huella digital» (fingerprinting), que combinan esos datos para
reconocer un navegador concreto aunque no haya cookies.

En una investigación sirve para entender qué ve un sitio de tu propio equipo y para comprobar si una herramienta,
una VPN o un navegador ocultan lo que dicen ocultar. Es útil como punto de partida antes de navegar con privacidad.

## Instalación

No hay nada que instalar. Entra en browserleaks.com y elige la prueba que te interese en el menú: IP, WebRTC,
canvas, WebGL, fuentes o funciones del navegador.

## Ejemplo práctico

Queremos ver si la VPN que usamos deja salir nuestra IP real por WebRTC:

1. Abre la prueba **WebRTC Leak Test** en una pestaña nueva, con la VPN desconectada, y anota la IP pública que aparece.
2. Conecta la VPN, cierra las pestañas anteriores y abre de nuevo la prueba en una pestaña nueva.
3. Compara las dos IP. Si la segunda sigue siendo la de tu operador y no la del servidor VPN, hay una fuga.

Usa siempre una pestaña nueva: una pestaña abierta antes de conectar la VPN puede conservar la conexión anterior.

## Requisitos y limitaciones

- Solo prueba lo que tu navegador y tu conexión permiten ver en ese momento: no es una auditoría completa.
- Varias pruebas dependen de JavaScript y de permisos del navegador. Si los bloqueas, verás menos datos.
- Los resultados de huella digital cambian con el hardware, los controladores y las extensiones.
- No es un servicio para comprobar a otras personas: úsalo sobre tu propio equipo.

## Errores frecuentes

- **Aparece una IP local o un nombre que termina en `.local`** → es el comportamiento normal de muchos navegadores
  Chromium. No es una fuga pública por sí solo.
- **Ves tu IP real aunque tengas VPN** → revisa que la prueba es de una pestaña nueva y que la VPN está conectada
  antes de abrirla. Si sigue apareciendo, desactiva WebRTC en el navegador o revisa la VPN.
- **La página no muestra nada** → activa JavaScript para esa web.

## Alternativas

ipleak.net se centra en IP, DNS y WebRTC, y es más directa si solo quieres comprobar fugas de conexión. Para
una navegación más protegida, Tor Browser cubre buena parte de lo que muestran estas pruebas.
