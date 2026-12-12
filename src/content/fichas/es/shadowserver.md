---
titulo: "Shadowserver Foundation"
descripcion: "Fundación sin ánimo de lucro que envía informes diarios gratuitos a quien administra una red, sobre servicios expuestos y malware."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Shadowserver Foundation es una organización sin ánimo de lucro que observa el tráfico y los escaneos de Internet para detectar amenazas. Con esos datos genera informes sobre lo que ha encontrado en las redes: servicios mal configurados que están abiertos al mundo, equipos infectados con botnets, sitios web comprometidos, y otros problemas.

Los informes se organizan por **ASN** (el número que identifica una red), por rango de IP o por dominio. Por eso su utilidad principal es **defensiva y para tu propia red**: saber si tu organización tiene algo expuesto que deberías corregir.

No es un buscador abierto en el que consultes cualquier IP. Para eso existen otras herramientas.

## Instalación

No hay software que instalar. Hay un panel público de estadísticas en `https://www.shadowserver.org/statistics/` y un formulario para suscribir una red en la sección de informes de red. Los informes se entregan por correo o por API; la API es la vía recomendada para automatizar la ingesta.

## Ejemplo práctico

Un informe sirve para una red que controla tu organización. Por eso el ejemplo es el proceso de alta, con datos ficticios, y no una consulta de prueba:

- Organización: `ejemplo.test`.
- Red de documentación: `192.0.2.0/24` (RFC 5737).
- ASN de documentación: `64496` (RFC 5398).

Pasos en el formulario «Subscribe to Reports»:

1. Indica la red que controlas, como ASN o rango CIDR.
2. Pon un contacto de la organización. Shadowserver usa el whois de la red para verificar la identidad.
3. Elige los tipos de informe que te interesen.
4. Recibe los ficheros CSV diarios, con marca temporal en UTC, y procésalos con tu herramienta habitual.

No hemos enviado ningún formulario: la suscripción requiere datos de contacto reales y validación por parte de Shadowserver. Por eso no hay salida que mostrar.

## Requisitos y limitaciones

- Está pensado para quien controla espacio de red o dominios, y para los CSIRT nacionales. Si no administras una red, no recibirás informes de terceros.
- Hay que demostrar la relación con la red. Declara solo rangos o ASN que controles; el servicio puede pedir aclaraciones.
- No hay plazo garantizado de entrega. La cola de generación de informes se vacía al menos una vez al mes.
- Los informes contienen direcciones IP de equipos ajenos. Trátalos según la política de protección de datos de tu organización.

## Errores frecuentes

- **Te piden validación de la red** → el contacto no aparece en el whois del rango. Usa un correo de la organización que figure allí.
- **Declaras un ASN entero que no controlas por completo** → el servicio lo cuestiona. Declara solo los rangos que son tuyos.
- **No llegan informes** → revisa la carpeta de spam y el estado de la suscripción. La entrega no tiene plazo fijo.

## Alternativas

Shodan y Censys permiten buscar servicios expuestos de cualquier IP o dominio, con un enfoque de investigación. Shadowserver está pensado para corregir lo que encuentra en tu propia red de forma continua.
