---
titulo: "Reacher"
descripcion: "Comprueba si una dirección de correo existe y puede recibir mensajes, sin enviar nada. Útil para depurar tus listas y validar tus propias direcciones."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Reacher (el proyecto `check-if-email-exists`, escrito en Rust) comprueba si una dirección de correo es válida y puede recibir mensajes **sin enviar ningún correo**. Para ello revisa la sintaxis, los registros DNS del dominio (MX), si el servidor acepta conexiones y qué responde el servidor de correo (SMTP) cuando le preguntas por el buzón.

El resultado incluye, entre otros datos:

- Si la dirección es alcanzable: `safe`, `risky`, `invalid` o `unknown`.
- Si el dominio es de correo desechable.
- Si es una cuenta de rol (tipo `info@` o `ventas@`).
- Si el servidor acepta cualquier dirección (*catch-all*), si el buzón está desactivado o lleno.
- Opcionalmente, la imagen de Gravatar y si aparece en Have I Been Pwned (con tu clave de esa API).

Es de código abierto (MIT). Sus autores ofrecen además un servicio de pago con interfaz web.

Su uso razonable es **verificar tus propias direcciones**: depurar la lista de contactos de tu asociación o negocio antes de un envío, o comprobar que los buzones genéricos de tu dominio (`contacto@`) están bien configurados.

## Instalación

Hay tres vías, todas en el README oficial:

- **Servidor HTTP con Docker** (el comando está arriba): después envías una petición `POST` a `http://localhost:8080/v0/check_email` con el correo en el cuerpo.
- **Binario de línea de comandos**: descárgalo de la página de versiones (hay para Linux y macOS), descomprime y ejecuta `check_if_email_exists`. Este binario comprueba desde tu propio equipo, sin servidor intermedio.
- **Biblioteca de Rust** (`check-if-email-exists` en `Cargo.toml`), si programas.

La comprobación SMTP necesita que tu red permita conexiones de salida por el **puerto 25**; muchos proveedores domésticos y de nube lo bloquean.

## Ejemplo práctico

Caso: comprobar una dirección antes de añadirla a una lista de contactos. Probado con la versión 0.11.11 del binario para Linux (`x86_64`):

```bash
tar xzf check_if_email_exists-x86_64-unknown-linux-musl.tar.gz
./check_if_email_exists ana@example.com
```

Salida (resumida):

```json
{
  "input": "ana@example.com",
  "is_reachable": "invalid",
  "mx": { "accepts_mail": false, "records": ["."] },
  "smtp": { "can_connect_smtp": false, "is_deliverable": false },
  "syntax": { "domain": "example.com", "is_valid_syntax": true, "username": "ana" }
}
```

La sintaxis es válida, pero `example.com` es un dominio reservado sin servidor de correo (`accepts_mail: false`), así que la dirección sale como `invalid`. Con una dirección real de tu dominio, `is_reachable` valdrá `safe` si el buzón existe, y `smtp.is_deliverable` te dirá si el servidor aceptaría el mensaje.

Pasos para depurar una lista: ejecútalo con cada dirección, descarta las `invalid`, mira las `risky` (por ejemplo, dominios *catch-all*) y deja las `safe`.

## Requisitos y limitaciones

- Necesita salida por el puerto 25 para la comprobación SMTP; sin ella, el resultado de `smtp` no es fiable.
- Consultar muchas direcciones del mismo servidor desde una misma IP puede hacer que te bloqueen. Para volúmenes grandes, el README recomienda proxies SOCKS5.
- La última versión estable es la 0.11.11; hay también versiones beta.
- Úsalo con direcciones propias o de tus contactos. No es una herramienta para adivinar correos de terceros.

## Errores frecuentes

- **`is_reachable: unknown`** → no se pudo determinar si la dirección es entregable. No significa que sea falsa.
- **`can_connect_smtp: false` con un dominio real** → tu red bloquea el puerto 25. Prueba desde otra red o con un servidor en la nube que lo permita.
- **Todas las direcciones de un dominio salen `risky`** → el dominio acepta cualquier dirección (*catch-all*); no se puede saber si un buzón concreto existe.
- **El contenedor de Docker no responde** → comprueba que has mapeado el puerto (`-p 8080:8080`) y que usas `POST`, no `GET`.

## Alternativas

VoilaNorbert incluye verificación de correos dentro de un servicio de pago para prospección comercial. Email Format no verifica direcciones: muestra los formatos de correo de una empresa. Si lo tuyo es saber si un correo se filtró, usa Have I Been Pwned.
