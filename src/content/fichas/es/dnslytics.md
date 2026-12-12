---
titulo: "DNSlytics"
descripcion: "Plataforma web para relacionar dominios e IP: qué otros dominios comparten una IP (Reverse IP), historial de alojamiento y datos WHOIS y DNS."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

DNSlytics es una plataforma web de **investigación de dominios e IP**. Muestra relaciones entre ellos: qué otros
dominios están alojados en la misma IP, en qué servidores ha estado un dominio a lo largo del tiempo, qué
servidores de nombres o de correo usa, y datos de WHOIS. Su principal herramienta para esto es **Reverse IP**.

En una investigación sirve para:

- Ver **qué otros dominios comparten servidor** con uno que te interesa. Un dominio sospechoso y una tienda falsa
  pueden estar en la misma IP, y eso da una pista.
- Revisar el **historial de alojamiento** de un dominio: cambios de proveedor o de IP a lo largo del tiempo.
- Localizar dominios que usan los mismos **servidores de nombres** (Reverse NS) o de **correo** (Reverse MX).

Los datos vienen de observaciones DNS e históricos. Son una base para formular hipótesis, no una prueba.

## Instalación

No hay nada que instalar. Se usa desde el navegador en `dnslytics.com`. Para automatizar, hay una API de pago que
necesita una clave; su documentación está en `dnslytics.com/api/`.

## Ejemplo práctico

Un informe menciona el dominio `ejemplo.test`, reservado para pruebas, y quieres saber qué otros dominios comparten
su IP:

1. Abre la herramienta **Reverse IP** (`dnslytics.com/reverse-ip`).
2. Escribe el dominio, o la IP si ya la tienes resuelta, y lanza la búsqueda.
3. Revisa la lista de dominios que aparecen. Fíjate en cuáles son de la misma organización y cuáles son de terceros
   (un hosting compartido agrupa a cientos de webs sin relación entre sí).
4. Para cada dominio sospechoso, consulta su historial de alojamiento y su WHOIS, y anota las fechas.
5. Guarda la búsqueda con la fecha: los resultados cambian con el tiempo.

No hemos podido ver resultados reales sin cuenta de pago, así que aquí no se muestra una salida; estos son los pasos.

## Requisitos y limitaciones

- No hemos podido confirmar qué se puede hacer sin cuenta ni cuánto cuesta cada plan. La web muestra planes
  mensuales y anuales.
- Una IP compartida por muchos dominios no significa que tengan relación. En hosting compartido es lo habitual.
- Los datos pueden estar incompletos o desactualizados.
- Usa la información para orientarte y verificar después con otras fuentes, como el propio registro WHOIS.

## Errores frecuentes

- **El dominio no devuelve nada** → puede que no esté en el índice o que no tenga IP activa en el momento de la
  consulta. Prueba con su versión `www`.
- **Aparecen cientos de dominios sin relación** → es el caso típico de un hosting compartido. Filtra por las
  coincidencias que te importan, como el mismo correo de contacto o el mismo registrante.
- **El historial no coincide con lo que ves hoy** → los datos son históricos; el alojamiento cambia y la base puede
  tardar en reflejarlo.
- **No puedes usar la API** → necesitas una clave de un plan que la incluya.

## Alternativas

DNSdumpster y dnsviz sirven para mapear la infraestructura DNS de un dominio; Shodan permite ver qué servicios
responden en una IP. Para comprobar certificados de un dominio, crt.sh es una opción gratuita.
