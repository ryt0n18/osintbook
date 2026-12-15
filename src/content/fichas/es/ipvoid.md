---
titulo: "IPVoid"
descripcion: "Comprueba si una IP o un dominio aparece en listas negras y muestra su puntuación de riesgo, su geolocalización y su proveedor de red."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

IPVoid es una web de comprobaciones rápidas sobre **reputación de direcciones IP y dominios**. Introduces una IP o un
dominio y la herramienta la contrasta con decenas de listas negras (DNSBL) y servicios de reputación a la vez.

Además del veredicto de cada lista, muestra datos de red que ayudan a contextualizar: país, proveedor de Internet y
sistema autónomo (AS), y una puntuación de riesgo. También señala si la IP parece un proxy, una VPN, un nodo de salida
de Tor o un centro de datos.

En una investigación sirve como primera comprobación: si un correo, un enlace o un registro de servidor trae una IP
desconocida, IPVoid dice rápidamente si otros la han marcado como problemática y qué tipo de red es.

## Instalación

No hay nada que instalar. Entra en [ipvoid.com](https://www.ipvoid.com), abre la herramienta **IP Blacklist Check**,
escribe la IP o el dominio y lanza la comprobación.

El sitio ofrece otras herramientas gratuitas de red (consulta DNS, edad de un dominio, expansión de URL acortadas). La
API para automatizar las consultas es un producto aparte, de la misma empresa (APIVoid).

## Ejemplo práctico

Un correo sospechoso trae un enlace que apunta a `203.0.113.10`, una IP de documentación. Quieres saber si esa
dirección figura en listas negras antes de hacer nada más:

1. Abre la herramienta **IP Blacklist Check**.
2. Escribe `203.0.113.10` en el campo de la IP y pulsa comprobar.
3. Revisa cuántas listas la marcan y con qué veredicto.
4. Mira la puntuación de riesgo y el proveedor o el sistema autónomo: una IP de un proveedor de alojamiento masivo
   puede salir marcada solo porque comparte red con otros.
5. Si necesitas más contexto, repite la consulta con el dominio del enlace.

Aquí no se muestra una salida: el sitio bloquea las consultas automáticas, así que estos son los pasos.

## Requisitos y limitaciones

- Es gratuita. En la web no aparece ningún inicio de sesión para las consultas básicas.
- Las listas negras no las controla IPVoid. Si una IP aparece marcada, cada lista tiene su propio procedimiento de
  retirada, y la herramienta enlaza a él desde el resultado.
- Una IP marcada no es automáticamente maliciosa. Puede ser un servicio compartido, un proxy legítimo o una red que
  alguien comprometió y ya se ha limpiado.
- La API es un servicio aparte, con una prueba gratuita de 30 días según la propia web. No está incluida en la herramienta web.

## Errores frecuentes

- **La IP sale limpia y la sospecha continúa** → las listas tardan en reflejar cambios. Repite la consulta más tarde y
  contrasta con otra fuente, como VirusTotal o Shodan.
- **Una IP de un gran proveedor aparece como riesgosa** → el riesgo puede venir de otros clientes de esa red. Mira el
  proveedor y no concluyas solo con la puntuación.
- **No encuentras el procedimiento para salir de una lista** → haz clic en el nombre de la lista dentro del resultado;
  desde ahí enlaza a su formulario de retirada.

## Alternativas

**VirusTotal** consulta IP, dominios y archivos contra decenas de motores y muestra también el historial de análisis.
**Shodan** complementa la comprobación porque dice qué servicios tiene abiertos esa IP.
