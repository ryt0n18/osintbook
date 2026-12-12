---
titulo: "Default Password Lookup Utility: contraseñas de fábrica"
descripcion: "Consulta las contraseñas de fábrica de routers y equipos para recuperar el acceso a los tuyos. La misma lista la usan también los atacantes."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Default Password Lookup Utility es una web de Forty Pound Head con una base de usuarios y contraseñas de fábrica de
equipos de red, servidores y software, agrupada por fabricante. La propia web indica unas 1.825 entradas.

Sirve para administradores que han perdido la clave de un equipo propio y no tienen a mano la documentación. Como
auditoría, también permite comprobar si un equipo de tu organización conserva una clave de fábrica.

El riesgo es el mismo: esa lista la usa quien intenta entrar en equipos ajenos. Entrar en un equipo sin permiso es
acceso no autorizado y es delito en la mayoría de países. Para tus equipos, la conclusión es cambiar las claves de
fábrica nada más instalar el equipo.

## Instalación

No hay nada que instalar. Busca el fabricante en la lista de la web o en el buscador. Las herramientas de la propia
web para generar contraseñas nuevas están enlazadas desde la misma página.

## Ejemplo práctico

Recuperar el acceso a tu router, que es tuyo:

1. Mira la etiqueta del router para saber fabricante y modelo.
2. Busca el fabricante en la web y localiza las entradas de tu modelo.
3. Prueba esos datos en la página de administración del router, normalmente en la dirección de la puerta de enlace.
   En la documentación de ejemplo se usa 192.0.2.1.
4. Si no entras, haz un reinicio de fábrica con el botón reset del equipo. El reinicio borra la configuración personalizada.
5. Ya dentro, cambia la contraseña por una nueva, única y fuerte, y desactiva el acceso remoto si no lo necesitas.

La ficha no muestra ninguna contraseña concreta: consúltala en la web y no la reutilices en otros equipos.

## Requisitos y limitaciones

- Solo para equipos propios o con permiso por escrito.
- La web no indica cuándo se actualizó por última vez la lista. Los valores de un modelo pueden no coincidir con el tuyo.
- Que una clave no aparezca no garantiza nada: el fabricante puede haber cambiado el valor por defecto.
- La web está en inglés.

## Errores frecuentes

- **Ninguna clave de la lista funciona** → prueba el reinicio de fábrica. Muchos equipos piden una contraseña propia en la primera configuración.
- **No cargan los datos de administración** → comprueba la dirección de administración en la etiqueta o en la configuración de tu red.
- **Tras el reinicio hay que configurarlo todo de nuevo** → es lo esperado: vuelve a poner el nombre y la clave de la red Wi-Fi.
- **Cambiaste la clave y la olvidaste** → repite el reinicio de fábrica y configura una clave que apuntes en un gestor de contraseñas.

## Alternativas

La fuente más fiable es la etiqueta o el manual del propio equipo, y el soporte oficial del fabricante. Para comprobar
tus propias claves frente a filtraciones, Have I Been Pwned.
