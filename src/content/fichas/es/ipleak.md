---
titulo: "ipleak.net"
descripcion: "Muestra tu IP pública, los servidores DNS que usa tu navegador y si hay fugas de WebRTC o DNS con una VPN. Comprueba tu propia conexión."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

ipleak.net es una página que te muestra, al abrirla, lo que tu conexión deja ver a los sitios web: tu IP pública,
los servidores DNS que consultas, la información de tu navegador y una ubicación aproximada según la IP. Incluye
pruebas de WebRTC, la tecnología que puede revelar tu IP real aunque uses una VPN o un proxy.

En una investigación sirve para comprobar tu propia conexión antes de navegar y para saber qué ve un sitio de ti.
Así sabes si tu VPN o tu proxy hacen lo que deben.

## Instalación

No hay nada que instalar. Abre ipleak.net en el navegador. La página ejecuta sus pruebas sola al cargar, y algunas
necesitan que actives JavaScript.

## Ejemplo práctico

Queremos comprobar que una VPN oculta nuestra IP y que los DNS no salen de nuestro proveedor:

1. Con la VPN desconectada, abre ipleak.net y anota la IP pública y los servidores DNS que aparecen.
2. Conecta la VPN y abre ipleak.net de nuevo, en una pestaña nueva.
3. La IP debe ser la del servidor de la VPN y no la de tu operador. Revisa que los DNS tampoco sean los de tu operador.
4. Si el apartado WebRTC muestra la IP de tu operador mientras la VPN está conectada, hay una fuga.

La ubicación que muestra la página es aproximada: la propia prueba indica un radio de precisión que puede ser de cientos de kilómetros.

## Requisitos y limitaciones

- Necesitas un navegador con JavaScript activo para ver todas las pruebas.
- La ubicación por IP es aproximada: no sirve para saber dónde está una persona.
- Una pestaña abierta antes de conectar la VPN puede mostrar datos antiguos. Por eso conviene probar en una pestaña nueva.
- No es una auditoría de seguridad: comprueba lo que se ve desde esa conexión en ese momento.
- No lo uses para comprobar la conexión de otras personas.

## Errores frecuentes

- **Ves la IP de tu operador con la VPN conectada** → hay una fuga o la VPN no está activa. Revisa la VPN y desactiva WebRTC en el navegador si hace falta.
- **Aparece una IP local o un nombre que termina en `.local`** → es normal en algunos navegadores y no es una fuga pública por sí sola.
- **La prueba de DNS dice que está pendiente** → espera unos segundos y recarga la página.

## Alternativas

BrowserLeaks ofrece más pruebas sobre el navegador: canvas, WebGL o fuentes. Si solo necesitas IP, DNS y WebRTC,
ipleak.net es más directa. Tor Browser evita muchas de estas fugas, aunque hay que usarlo como navegador principal.
