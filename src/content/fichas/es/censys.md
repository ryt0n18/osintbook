---
titulo: "Censys"
descripcion: "Buscador de equipos, webs y certificados expuestos en internet: qué servicios abre una IP o un dominio. Plan gratuito con créditos mensuales."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Censys es un **buscador de internet por dentro**. Escanea de forma continua las direcciones IP públicas y guarda
qué servicios responden en cada una (web, correo, acceso remoto, bases de datos…), qué programa y versión usan y qué
**certificados TLS** presentan (los que permiten el candado `https`). Sobre esos datos puedes buscar como en
cualquier buscador.

En una investigación, o en la defensa de tu propia organización, sirve para:

- Ver qué servicios tiene abiertos una IP, sin conectarte tú a ella.
- Descubrir qué máquinas de una organización están expuestas, buscando por su dominio o por sus certificados.
- Encontrar otros equipos con la misma configuración o el mismo certificado, útil para seguir infraestructura que
  se repite.
- Ver cómo ha cambiado una IP en el tiempo, según su historial.

Es un servicio comercial con un plan gratuito. Se usa desde la web (la «Platform»), desde su API y desde una
herramienta de terminal oficial llamada `cencli`. Tiene una extensión para el navegador que consulta IP al vuelo.
Su lenguaje de búsqueda se llama **CenQL**.

## Instalación

Para usar la web no instalas nada: crea una cuenta gratuita en la [Platform de Censys](https://platform.censys.io).
Las consultas de IP sueltas de la extensión no piden cuenta.

La herramienta de terminal `cencli` se instala con Homebrew en macOS y Linux. En Windows hay que bajar el binario
desde la página de versiones del repositorio oficial y añadirlo al `PATH`. Después te autenticas con tu cuenta:

```bash
censys auth login
```

Cuidado con el nombre: existe una herramienta antigua, instalable con `pip install censys`, de la versión previa
del servicio («Legacy Search»). La documentación avisa de que se puede desinstalar si choca con `cencli`.

Hay también una extensión oficial para Chrome.

## Ejemplo práctico

Caso: eres el responsable de la web de tu organización (aquí, `example.com`) y quieres saber qué ve un atacante
desde fuera. Como Censys exige cuenta, aquí no se muestra una salida; estos son los pasos.

1. Entra en la Platform con tu cuenta gratuita.
2. Escribe el dominio entre comillas en el buscador: `"example.com"`. Es una búsqueda de texto libre y encuentra
   los registros que lo mencionan en cualquier campo, incluidos los certificados emitidos a ese nombre.
3. Abre cada equipo que salga. Verás sus puertos, servicios y versiones, sistema operativo, ubicación aproximada y
   datos de WHOIS. Anota los que no esperabas encontrar: un panel de administración, una base de datos abierta.
4. Afina con pares campo-valor, por ejemplo `host.location.city="Ann Arbor"`, combinados con `and`, `or` y `not`.
   Los campos disponibles están en la página de definiciones de datos de la Platform.
5. Para repetirlo desde la terminal, `censys view 8.8.8.8` muestra el registro de un equipo (cambia la IP por una
   tuya) y `censys search` lanza una búsqueda.

Cada consulta, búsqueda o apertura de un registro gasta **créditos**.

## Requisitos y limitaciones

- Hace falta cuenta. La cuenta gratuita incluye 100 créditos al mes que caducan a fin de mes, y cada búsqueda o
  consulta de un registro cuesta un crédito, según su documentación.
- Con la cuenta gratuita ves los protocolos y servicios básicos y una parte limitada de los datos. Lo demás (más
  datos, expresiones regulares, módulos de amenazas) pide planes de pago o de empresa.
- Es una foto de cuando Censys pasó por esa IP: puede estar desactualizada. Algunas funciones permiten reescanear.
- Ver un servicio expuesto no da permiso para entrar. Úsalo para investigar y proteger, no para acceder a sistemas
  ajenos.

## Errores frecuentes

- **No encuentras lo que viste en tutoriales antiguos** → muchos tutoriales usan la versión anterior (Legacy Search,
  `search.censys.io`) y su sintaxis. La Platform actual usa CenQL y los campos son distintos; hay una guía de
  diferencias en la documentación.
- **`cencli` da error al autenticarte o no tiene permisos** → tu cuenta necesita el rol «API Access» en la
  organización con la que trabajas.
- **Sale un candado en un dato** → pertenece a un plan superior al tuyo.
- **Te quedas sin créditos a mitad de mes** → cada página nueva de resultados también gasta. Afina la búsqueda
  antes de recorrerla.

## Alternativas

Shodan es el competidor más conocido y tiene más tutoriales; Censys destaca por la parte de certificados, el
historial y el lenguaje de consulta por campos. Cada uno ve cosas distintas, así que en una investigación seria
conviene contrastarlos. Si solo te interesan los subdominios de una organización a partir de sus certificados, crt.sh
es gratis y no pide cuenta.
