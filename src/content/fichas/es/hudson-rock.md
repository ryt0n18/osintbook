---
titulo: "Hudson Rock"
descripcion: "Herramientas gratuitas de una empresa de ciberinteligencia para saber si tu correo, usuario o dominio aparece en equipos infectados por infostealers."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Hudson Rock es una empresa de ciberinteligencia que trabaja con datos de equipos infectados por **infostealers**: programas maliciosos que roban contraseñas, cookies de sesión y otros datos guardados en el navegador. Su página de herramientas gratuitas ofrece, entre otras:

- Búsqueda por **correo o nombre de usuario**, para saber si aparece en una infección.
- Búsqueda por **dominio**, para saber si hay empleados o clientes de tu organización afectados.
- Búsqueda por **app de Android** (con el nombre del paquete de Google Play), para saber si hay usuarios de esa app con credenciales comprometidas.

Sirve como Have I Been Pwned, pero para infecciones de equipos en vez de brechas de servicios. Úsala con tus correos y con el dominio de tu organización: si sale un positivo, lo que toca es limpiar el equipo y cambiar credenciales.

## Instalación

No hay nada que instalar: es una web. Entra en la [página de herramientas gratuitas](https://www.hudsonrock.com/threat-intelligence-cybercrime-tools), elige la búsqueda y escribe tu dato. Para uso a mayor escala hay una API de pago con clave, documentada en `docs.hudsonrock.com`.

## Ejemplo práctico

Caso: quieres saber si tu correo aparece en un equipo infectado. Las búsquedas rechazan direcciones y dominios reservados (como `example.com`), así que aquí no se muestra una salida; estos son los pasos.

1. Abre la búsqueda por correo y escribe **tu** dirección.
2. Si hay resultado, significa que un equipo con tu cuenta guardada estuvo infectado en algún momento.
3. Pasa un antivirus a tus equipos (o reinstala el que dudes) **antes** de cambiar nada: si sigue infectado, el programa verá la contraseña nueva.
4. Cierra las sesiones abiertas de esa cuenta, cambia las contraseñas desde un equipo limpio y activa la verificación en dos pasos.
5. Si eres responsable de un dominio, repite la búsqueda con él y pasa la lista de afectados al equipo de seguridad.

## Requisitos y limitaciones

- La parte gratuita es limitada; el detalle completo y la API son de pago.
- «No aparece» no garantiza que estés limpio: solo cubre las infecciones que Hudson Rock tiene.
- Consulta solo tus correos y los dominios que administras.
- Su web usa protección anti-robots y puede bloquear VPN o accesos automáticos.

## Errores frecuentes

- **La página te bloquea o pide una comprobación anti-robots** → desactiva la VPN o el bloqueador y recarga.
- **Sale tu correo y no sabes qué hacer** → empieza por limpiar el equipo y después cambia las contraseñas.
- **La búsqueda rechaza un dominio** → los dominios reservados (`example.com`) no se aceptan; usa un dominio real que administres.

## Alternativas

Have I Been Pwned avisa de brechas en servicios y es lo primero que conviene mirar; Hudson Rock completa la imagen con las infecciones de equipos. Para analizar un archivo que sospeches que es un infostealer, usa VirusTotal.
