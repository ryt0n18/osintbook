---
titulo: "ONYPHE"
descripcion: "Buscador de superficie expuesta en internet: puertos, certificados, software y vulnerabilidades de IP y dominios, con consultas en lenguaje OQL."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

ONYPHE es una plataforma que **recorre internet** y guarda qué responde cada IP y cada dominio: puertos abiertos,
servicios, certificados TLS, software detectado y algunas debilidades. Se parece a Shodan en la idea, aunque con su
propio índice, su lenguaje de consulta y productos orientados sobre todo a empresas.

En una investigación sirve para:

- Ver qué **servicios expuestos** tiene una IP o un dominio, sin conectarte a ellos.
- Localizar **certificados TLS** asociados a un dominio o a una organización.
- Encontrar equipos con un **software o versión** concreta, por ejemplo para medir cuántos siguen sin parchear.
- Cruzar IP con **vulnerabilidades conocidas**, como las de la lista de explotación activa de CISA.

Según su propia web, ofrece productos de gestión de superficie de ataque (ASM), un conjunto de datos de
inteligencia de amenazas (Ctiscan) y una API REST que devuelve JSON. La web no detalla un plan gratuito en la
página que hemos revisado; los productos piden cuenta, y para usar la API hace falta una clave.

## Instalación

No hay nada que instalar. Trabajas desde el navegador, con una cuenta, o llamando a la API con una clave.

Las consultas usan **OQL** (ONYPHE Query Language): filtros del tipo `FILTRO:VALOR`, que se combinan entre sí. Por
ejemplo, `protocol:rdp` busca servicios RDP. Si combinas filtros sobre dominios, cada uno se aplica por separado,
así que revisa la documentación de OQL para no confundir campos parecidos.

Para automatizar, la documentación describe la API REST; hay también ejemplos de uso desde PowerShell en
proyectos de terceros.

## Ejemplo práctico

Quieres saber si el dominio de una organización de prueba (`ejemplo.test`, reservado para pruebas) tiene algún
servicio de acceso remoto visible desde internet:

1. Entra con tu cuenta y abre el buscador.
2. Escribe una consulta de dominio, por ejemplo `domain:ejemplo.test`. Si el dominio no existe en el índice, no
   habrá resultados, y eso también es un dato.
3. Añade un filtro de protocolo, como `protocol:rdp`, para ver si algún host responde por ese servicio.
4. Para cada resultado, mira los puertos, la fecha de la última observación y las etiquetas de vulnerabilidad.
5. Anota la fecha: el índice es una foto del pasado, no del estado actual de la máquina.

No hemos podido ejecutar estas consultas porque requieren cuenta, así que aquí no se muestra una salida; estos son
los pasos.

## Requisitos y limitaciones

- Hace falta cuenta para la mayoría de funciones y clave para la API.
- Los planes de pago y las cuotas de consulta cambian; consulta la web oficial antes de planificar un uso
  frecuente.
- Lo que muestra es lo que el escáner vio en su última pasada. Una máquina puede haber cambiado desde entonces.
- Ver un servicio expuesto no te da permiso para entrar en él. Úsalo para medir tu propia superficie o investigar
  infraestructura, no para acceder a sistemas ajenos.

## Errores frecuentes

- **La consulta no devuelve nada** → revisa que el filtro esté bien escrito (`FILTRO:VALOR`, sin espacios alrededor
  de los dos puntos) y prueba primero con un dominio o IP que sepas que existe.
- **Los datos parecen antiguos** → es normal: el índice se actualiza por pasadas. Mira la fecha de cada resultado.
- **Un resultado aparece en una IP que no es de la organización** → los certificados y los nombres compartidos
  pueden apuntar a infraestructura de terceros, como hostings o CDN. Confirma antes de atribuirlo.
- **Te quedas sin cuota** → las consultas consumen créditos según el producto; revisa el consumo en tu cuenta.

## Alternativas

Shodan es el buscador de este tipo más conocido y el que tiene más tutoriales. Censys se centra mucho en
certificados y en datos de internet a gran escala. Como cada buscador ve partes distintas de internet, para un
caso serio conviene contrastar al menos dos.
