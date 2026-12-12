---
titulo: "Wappalyzer"
descripcion: "Detecta el CMS, el servidor, las librerías y los servicios que usa una web. Se usa como extensión del navegador para ver la pila tecnológica de un sitio."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Wappalyzer identifica las tecnologías de una página web: el gestor de contenidos (WordPress, por ejemplo), el
framework de JavaScript, el servidor, las analíticas, las herramientas de publicidad o los servicios de terceros que
carga. Lo hace leyendo lo que el navegador recibe: cabeceras HTTP, código de la página, scripts y algunas huellas
conocidas de cada tecnología.

En OSINT sirve para hacerte una idea rápida de cómo está construido un sitio, por ejemplo para revisar tu propia web
y saber qué versiones de software expones, o para entender la infraestructura de una organización de la que solo
tienes su dominio. Es una pieza de reconocimiento: no dice nada de las personas detrás de la web.

Es una extensión de pago por niveles: hay un uso gratuito para investigar webs y planes de pago para listas, integraciones
y API.

## Instalación

La forma habitual es la extensión del navegador. Instálala desde la tienda oficial de tu navegador (la ficha enlaza la
de Chrome) y, con la extensión activa, abre cualquier página: el icono muestra las tecnologías detectadas. Haz clic
en él para ver la lista completa.

No hay comandos que ejecutar en la terminal. Para uso automático hace falta la API, documentada en la web de
Wappalyzer, que exige cuenta.

## Ejemplo práctico

Caso: revisas si tu blog personal, al que llamaremos `example.com`, expone su versión de software. Es un dominio
reservado para ejemplos, así que el resultado es orientativo.

1. Abre `https://example.com` en el navegador con la extensión instalada.
2. Pulsa el icono de Wappalyzer. Revisa la lista de tecnologías y, en especial, si aparece un gestor de contenidos o
   una librería con versión visible.
3. Si ves una versión antigua, actualiza el software o quita la cabecera o el metadato que la muestra.
4. Vuelve a abrir la página y comprueba que la lista ha cambiado.

Como la extensión funciona dentro del navegador, no hay una salida de terminal que mostrar; los pasos son los de arriba.

## Requisitos y limitaciones

- Un navegador compatible con la extensión (Chrome o Firefox). No funciona en el móvil.
- Detecta lo que la página deja ver. Una tecnología que oculta sus huellas puede pasar desapercibida.
- La detección se basa en reglas que se mantienen aparte. Una tecnología nueva puede no aparecer hasta que se añade.
- Para listas, integraciones y API hay que pagar un plan.

## Errores frecuentes

- **El icono no muestra nada** → la página aún no ha cargado del todo o es una página interna del navegador. Recarga y
  prueba en una web pública.
- **Aparecen tecnologías que no reconoces** → puede tratarse de servicios de terceros (analítica, publicidad, fuentes).
  No significa que estén dentro del servidor.
- **La extensión falla al abrirse** → desactiva otras extensiones que modifiquen cabeceras o scripts y vuelve a probar.

## Alternativas

Si quieres ver los datos de red de una web además de su tecnología, Robtex o Domain Dossier te darán IP, servidores de
nombres y registros DNS. Para comparar cómo cambia la pila de una web a lo largo del tiempo, Similarweb y Semrush
ofrecen análisis de tráfico y de competencia, aunque su enfoque es comercial.
