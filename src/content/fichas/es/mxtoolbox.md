---
titulo: "MxToolbox"
descripcion: "Conjunto de pruebas web de DNS y correo: registros MX, SPF, DKIM y DMARC, listas negras y diagnóstico del servidor de correo de un dominio."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

MxToolbox es una colección de **comprobaciones de DNS y correo electrónico** en la web. Su herramienta principal, la *SuperTool*, reúne en un solo cuadro de búsqueda lo que antes obligaba a usar varias: escribes un dominio, una IP o un nombre de equipo, y eliges (o deja que adivine) qué comprobar.

Entre las consultas que admite están los registros `a`, `aaaa`, `cname`, `mx`, `txt`, `soa`, `ptr`, la consulta `whois`, las políticas de correo `spf`, `dkim`, `dmarc`, `bimi` y `mta-sts`, la comprobación `blacklist` (si una IP o un nombre aparece en listas de reputación de spam), `smtp` (prueba del servidor de correo), además de `ping`, `trace`, `http` y `https`.

En una investigación y para defensa sirve para:

- Ver cómo está configurado el **correo de un dominio**: quién lo recibe y qué protecciones tiene contra la suplantación.
- Comprobar si **tu propia IP o dominio** está en listas negras.
- Entender por qué un correo legítimo acaba en spam, o si un dominio parecido al tuyo podría usarse para suplantarte.

## Instalación

No se instala: usa la web (https://mxtoolbox.com/). Para programas existe una API REST, que requiere una clave de API; según su documentación, una cuenta gratuita incluye 68 consultas DNS de arranque.

## Ejemplo práctico

Caso: quieres saber si el dominio `example.com` puede ser suplantado en correos falsos.

1. Abre la SuperTool en https://mxtoolbox.com/SuperTool.aspx.
2. Escribe `mx:example.com` y pulsa el botón. Muestra los registros MX: servidores a los que se entregaría el correo. Comprobado con `dig`, `example.com` publica un registro MX nulo (`0 .`), es decir, declara que **no recibe correo**.
3. Escribe `spf:example.com`. La comprobación con `dig` da `v=spf1 -all`: ningún servidor está autorizado a enviar correo en su nombre.
4. Escribe `dmarc:example.com`. Con `dig`, `_dmarc.example.com` publica `v=DMARC1;p=reject;…`: pide rechazar los mensajes que no pasen las comprobaciones. Con estos tres datos, un correo falso con ese dominio debería rechazarse.
5. Repite los mismos pasos con **tu dominio**. Si falta SPF o DMARC, o DMARC solo tiene `p=none`, tu dominio es más fácil de suplantar.
6. Para ver el estado de la IP de tu servidor de correo, usa `blacklist:` seguido de la IP.

Además, la API tiene un punto de prueba sin clave: `curl "https://mxtoolbox.com/api/v1/lookup/dns/example.com"`. Devolvió un JSON con el servidor DNS que respondió (`elliott.ns.cloudflare.com`) y una lista de pruebas aprobadas y avisos. Entre los avisos, que el número de serie del SOA tiene un formato no válido y que su valor de caducidad está fuera del rango recomendado.

## Requisitos y limitaciones

- La web requiere JavaScript.
- La API tiene cuota gratuita limitada y planes de pago; su web también ofrece productos de supervisión de pago.
- Estar en una lista negra no siempre es culpa tuya: cada lista tiene sus criterios y su proceso de retirada.
- Solo muestra datos públicos de DNS y del servidor; no ve el contenido de los correos.

## Errores frecuentes

- **Cambias un registro DNS y la consulta muestra el valor viejo** → algunas consultas usan servidores que guardan copias temporales. Espera a que caduque el valor anterior (el TTL) y repite.
- **El `blacklist:` de un dominio dice «listado» pero tu correo llega** → no todos los servidores consultan todas las listas. Mira cuál te lista y qué motivo da.
- **Un SPF con muchos `include:` falla en algunos receptores** → el estándar limita a 10 las búsquedas DNS por comprobación; simplifica el registro.
- **La API devuelve error de autorización** → falta la clave en la cabecera `Authorization`.

## Alternativas

Para ver todos los **certificados emitidos para un dominio**, crt.sh. Para saber si una IP o un dominio está marcado como malicioso por motores de seguridad, VirusTotal. Para registros DNS sueltos, `dig` en tu terminal hace lo mismo sin intermediarios.
