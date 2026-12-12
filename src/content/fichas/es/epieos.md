---
titulo: "Epieos"
descripcion: "Servicio web de búsqueda inversa de correo: muestra qué cuentas y datos públicos hay asociados a una dirección. Úsalo para revisar tu propia huella."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Epieos es un servicio web de **búsqueda inversa de correo**: escribes una dirección (también admite búsqueda por teléfono) y te enseña qué cuentas y datos públicos hay ligados a ella, por ejemplo en Google. La herramienta de correo es la que enlaza OSINT Framework (`tools.epieos.com/email.php`). Tiene versión gratuita y funciones de pago.

El uso útil para ti es **defensivo**: pasar tus propias direcciones para ver qué se puede averiguar de ellas. Si tu cuenta de Google muestra públicamente tu nombre, tu foto o tus reseñas, o si el correo figura en servicios que ya no usas, tú decides qué ocultar, qué ajustar y qué cuentas borrar.

## Instalación

No hay nada que instalar. Entra en [epieos.com](https://epieos.com), abre la herramienta de correo, escribe la dirección y lanza la búsqueda. Si quieres ver más resultados, la web ofrece cuenta y plan de pago.

## Ejemplo práctico

Caso: quieres saber qué puede ver un desconocido de tu correo personal. El servicio bloquea las consultas automáticas, así que aquí no se muestra una salida; estos son los pasos desde el navegador.

1. Abre la herramienta de correo y escribe **tu** dirección (en una guía de ejemplo sería `ana@example.com`, que no devolvería nada).
2. Lanza la búsqueda y espera a que terminen todos los módulos.
3. Revisa cada resultado. Si aparecen tu nombre, tu foto o reseñas públicas de Google, abre la configuración de privacidad de tu cuenta de Google y limita lo que se ve.
4. Apunta los servicios donde sale tu correo y cierra las cuentas que ya no uses.
5. Repite con tus otras direcciones, sobre todo la del trabajo si tu organización lo permite.

## Requisitos y limitaciones

- Sin cuenta, solo ves una parte de las comprobaciones; las más amplias son de pago.
- Lo que devuelve depende de la privacidad de cada servicio.
- Un correo sin resultados no prueba que no tengas cuentas, solo que esos módulos no encontraron nada.
- Úsalo con tus direcciones o las de tu organización.
- La web filtra los accesos automáticos: con VPN o scripts puede mostrar un bloqueo.

## Errores frecuentes

- **La página muestra un bloqueo o error 403** → es su protección anti-robots. Desactiva la VPN o el bloqueador, o prueba otro navegador.
- **Sin resultados para un correo que sabes que existe** → el servicio puede no exponer nada público. Es lo deseable.
- **Te pide pagar para ver un módulo** → las comprobaciones extendidas no son gratuitas. Para lo básico, Holehe hace algo parecido gratis desde la terminal.

## Alternativas

Si prefieres algo que controles tú y sea gratuito, Holehe comprueba en qué webs está registrado un correo y GHunt se centra en lo que Google muestra de una cuenta. Para saber si tu correo salió en una filtración, usa Have I Been Pwned. Epieos reúne varias comprobaciones en una página, pero es un servicio cerrado.
