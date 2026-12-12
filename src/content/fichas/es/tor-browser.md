---
titulo: "Tor Browser"
descripcion: "Navegador que envía tu tráfico por la red Tor para que las webs no vean tu IP real. Descárgalo solo desde torproject.org o Google Play."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Tor Browser es un navegador basado en Firefox que hace pasar tu tráfico por la red Tor. Tu conexión da
varios rodeos por relés voluntarios antes de llegar a la web. Así, el sitio que visitas no ve tu IP real, y quien
vigila tu conexión desde fuera ve que usas Tor, pero no qué páginas abres.

En una investigación sirve para consultar fuentes sin que el sitio registre tu conexión personal, y para comprobar
cómo ve una web a un visitante externo. Ojo: Tor protege la conexión, no a ti. Si inicias sesión con tu cuenta
personal o te identificas en la página, el sitio sabe quién eres.

## Instalación

- **Windows, macOS y Linux**: descarga el paquete desde la página oficial de descargas de The Tor Project
  (torproject.org/download). No hay comandos que copiar: ejecuta el instalador o descomprime el paquete y abre el navegador.
- **Android**: la app «Tor Browser» la publica The Tor Project en Google Play.

Al abrirlo, pulsa **Conectar**. La primera conexión puede tardar un rato.

## Ejemplo práctico

Queremos saber si nuestra conexión sale por Tor. La web `check.torproject.org` lo indica. Desde una terminal,
una conexión normal responde así:

```text
$ curl -s https://check.torproject.org/api/ip
{"IsTor":false,"IP":"<omitida>"}
```

Esa salida es de una conexión sin Tor, comprobada el 12 de diciembre de 2026; la IP se ha omitido. Si abres
`check.torproject.org` dentro de Tor Browser, la página debe indicar que estás usando Tor. Así confirmas que
la navegación pasa por la red antes de investigar.

## Requisitos y limitaciones

- Va más lento que un navegador normal: es el precio de dar tantos rodeos.
- Tor no te anonimiza si inicias sesión con tu cuenta personal, abres documentos que te identifican o usas
  extensiones externas.
- Algunas webs bloquean o piden verificaciones a quien usa Tor.
- Es legal en la mayoría de países, pero algunos lo restringen. Consulta la normativa de tu lugar.
- Tor Browser protege la navegación, no el equipo. Si necesitas no dejar rastro en el ordenador, mira Tails.

## Errores frecuentes

- **No conecta** → revisa la hora del equipo y el cortafuegos. En redes que bloquean Tor, el manual oficial explica
  cómo usar puentes (bridges).
- **Sigues viendo tu IP** → estás usando otro navegador o una extensión que salta el proxy. Navega siempre con Tor Browser.
- **Las páginas cargan muy despacio** → es lo normal. Cierra pestañas y evita vídeos pesados.

## Alternativas

Tails es un sistema completo que usa Tor para todo lo que hace y no deja rastro en el equipo por defecto. Es mejor
si quieres una sesión aislada. Para comprobar qué ve una web de tu navegador, BrowserLeaks e ipleak.net sirven de prueba.
