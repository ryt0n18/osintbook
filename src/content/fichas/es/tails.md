---
titulo: "Tails"
descripcion: "Sistema operativo que arranca desde un USB, envía todo el tráfico por Tor y no deja rastro en el equipo por defecto. Para navegar con más privacidad."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Tails es un sistema operativo completo que se ejecuta desde un USB, sin tocar el disco del ordenador. Todo su tráfico
pasa por la red Tor y, por defecto, no guarda nada en el equipo: al apagarlo, la sesión desaparece.

En una investigación sirve para trabajar desde un entorno limpio y aislado de tu sistema habitual, sobre todo
cuando el equipo de casa o del trabajo no es de confianza o está controlado. Tails no te hace invisible frente a
quien inicie sesión contigo o te identifique en la página; protege la conexión y el rastro que deja el equipo.

Tails es software libre. La versión actual es la 7.19, publicada el 8 de diciembre de 2026.

## Instalación

Tails se instala escribiendo la imagen en un USB desde otro sistema. La documentación oficial tiene una guía para
cada uno:

- **Windows**: guía de instalación para Windows en tails.net.
- **macOS**: guía de instalación en tails.net, pestaña de macOS.
- **Linux**: guía de instalación para Linux en tails.net, con la opción de consola para Debian y Ubuntu.

Al escribir el USB se borra su contenido, así que usa un USB vacío o que no te importe perder. Después, arranca el
ordenador desde ese USB. Mira el arranque en la configuración de la BIOS o UEFI de tu equipo.

## Ejemplo práctico

Queremos comprobar que la sesión de Tails sale por Tor antes de hacer una búsqueda de prueba:

1. Arranca Tails desde el USB y espera a la pantalla de inicio.
2. Abre el **Tor Connection**. Cuando termine de conectar, Tails indica que estás conectado a la red Tor.
3. Abre el navegador de Tails y entra en `check.torproject.org`. La página debe indicar que usas Tor.
4. Haz la búsqueda de prueba con un término ficticio y apaga Tails al terminar.

Si quieres conservar algo entre sesiones, Tails tiene una función de almacenamiento cifrado. Revisa antes qué guardas.

## Requisitos y limitaciones

- Necesitas un USB de un tamaño adecuado y un equipo que arranque desde USB. La web oficial indica los requisitos.
- Tails no funciona en móviles ni tabletas: sus equipos son muy distintos a los ordenadores.
- Es más lento que un sistema normal, porque todo va por Tor.
- Lo que hagas dentro de Tails puede identificarte si inicias sesión con tu cuenta personal o descargas documentos
  que te identifican.
- Algunos sitios bloquean o piden verificaciones a quien usa Tor.

## Errores frecuentes

- **El ordenador no arranca desde el USB** → cambia el orden de arranque en la BIOS o UEFI, o desactiva el arranque seguro si la guía lo indica.
- **Tails no conecta a Tor** → revisa la red. En redes que bloquean Tor, la documentación oficial explica cómo usar puentes.
- **Se pierden los datos al apagar** → es el comportamiento por defecto. Para guardar algo, usa el almacenamiento cifrado de Tails.

## Alternativas

Tor Browser es la opción cuando solo necesitas navegar con Tor sin cambiar de sistema. Tails es mejor si quieres
además que el equipo no quede con rastro de tu sesión.
